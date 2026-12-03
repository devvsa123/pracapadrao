// Área do administrador. Ações via ?action=...
//   POST login {user, pass} | POST logout | GET state
//   POST divisions {divisions: []} | POST open {open: bool} | POST reset {confirm: "ZERAR"}
import { CATEGORIES, ROSTER, formatNip } from "../lib/roster.js";
import { getStore } from "../lib/store.js";
import { send, readBody, wrap, checkCredentials, newToken, sessionCookie, clearCookie, isAdmin } from "../lib/http.js";

function actionOf(req) {
  return new URL(req.url, "http://x").searchParams.get("action") || "";
}

export default wrap(async (req, res) => {
  const action = actionOf(req);

  if (action === "login") {
    if (req.method !== "POST") return send(res, 405, { error: "Método não permitido" });
    const { user, pass } = await readBody(req);
    if (!checkCredentials(user || "", pass || "")) return send(res, 401, { error: "Usuário ou senha inválidos." });
    const token = newToken();
    return send(res, 200, { ok: true, token }, { "Set-Cookie": sessionCookie(token) });
  }
  if (action === "logout") return send(res, 200, { ok: true }, { "Set-Cookie": clearCookie });

  if (!isAdmin(req)) return send(res, 401, { error: "Não autenticado." });
  const store = getStore();

  if (action === "state") return send(res, 200, await buildState(store));

  if (req.method !== "POST") return send(res, 405, { error: "Método não permitido" });
  const body = await readBody(req);

  if (action === "divisions") {
    const list = [...new Set((body.divisions || []).map((d) => String(d).replace(/\|/g, "/").trim()).filter(Boolean))];
    await store.setDivisions(list);
    return send(res, 200, { ok: true, divisions: list });
  }
  if (action === "open") {
    await store.setOpen(!!body.open);
    return send(res, 200, { ok: true });
  }
  if (action === "reset") {
    if (body.confirm !== "ZERAR") return send(res, 400, { error: 'Digite "ZERAR" para confirmar.' });
    await store.reset();
    return send(res, 200, { ok: true });
  }
  send(res, 400, { error: "Ação desconhecida." });
});

async function buildState(store) {
  const [voters, tally, divisions, open] = await Promise.all([
    store.getVoters(), store.getTally(), store.getDivisions(), store.isOpen(),
  ]);

  // Divisões que aparecem nos votos mas foram removidas da lista continuam no resultado.
  const allDivs = [...divisions];
  for (const k of Object.keys(tally)) {
    const d = k.split("|")[1];
    if (!allDivs.includes(d)) allDivs.push(d);
  }

  const results = CATEGORIES.map((c) => {
    const candidates = ROSTER.filter((p) => p.cat === c.id).map((p) => {
      const porDivisao = {};
      let total = 0;
      for (const d of allDivs) {
        const n = tally[`${c.id}|${d}|${p.nip}`] || 0;
        if (n) porDivisao[d] = n;
        total += n;
      }
      return { nip: p.nip, nipFmt: formatNip(p.nip), posto: p.posto, esp: p.esp, nome: p.nome, total, porDivisao };
    });
    candidates.sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome));
    return { ...c, candidates, totalVotos: candidates.reduce((s, x) => s + x.total, 0) };
  });

  const votedSet = new Set(voters.map((v) => v.nip));
  const faltam = CATEGORIES.map((c) => ({
    ...c,
    pessoas: ROSTER.filter((p) => p.cat === c.id && !votedSet.has(p.nip))
      .map((p) => ({ nipFmt: formatNip(p.nip), posto: p.posto, esp: p.esp, nome: p.nome })),
  }));

  const votaram = voters
    .map((v) => ({ ...v, nipFmt: formatNip(v.nip) }))
    .sort((a, b) => String(b.em).localeCompare(String(a.em)));

  const porDivisao = {};
  for (const v of voters) porDivisao[v.divisao] = (porDivisao[v.divisao] || 0) + 1;

  return {
    open,
    divisions,
    allDivisions: allDivs,
    resumo: {
      totalVotos: voters.length,
      listaTotal: ROSTER.length,
      listaVotaram: voters.filter((v) => v.tipo === "LISTA").length,
      oficiais: voters.filter((v) => v.tipo === "OFICIAL").length,
      porDivisao,
    },
    results,
    faltam,
    votaram,
  };
}
