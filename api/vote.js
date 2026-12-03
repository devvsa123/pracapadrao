// Registra o voto: 1 candidato por categoria + divisão do eleitor.
// O NIP é gravado apenas na lista de "quem votou"; os votos vão para contadores anônimos.
import { BY_NIP, CATEGORIES, normalizeNip, formatNip } from "../lib/roster.js";
import { getStore } from "../lib/store.js";
import { send, readBody, wrap } from "../lib/http.js";

export default wrap(async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Método não permitido" });
  const body = await readBody(req);
  const nip = normalizeNip(body.nip);
  if (nip.length !== 8) return send(res, 400, { error: "NIP inválido." });

  const store = getStore();
  const [open, divisions] = await Promise.all([store.isOpen(), store.getDivisions()]);
  if (!open) return send(res, 403, { error: "A votação está encerrada." });

  const divisao = String(body.divisao || "");
  if (!divisions.includes(divisao)) return send(res, 400, { error: "Selecione a sua divisão." });

  const votes = body.votes || {};
  const fields = [];
  for (const c of CATEGORIES) {
    const cand = BY_NIP.get(normalizeNip(votes[c.id]));
    if (!cand || cand.cat !== c.id) return send(res, 400, { error: `Escolha um candidato em ${c.label}.` });
    fields.push(`${c.id}|${divisao}|${cand.nip}`);
  }

  const p = BY_NIP.get(nip);
  const info = p
    ? { nip, tipo: "LISTA", nome: p.nome, posto: p.posto, cat: p.cat, divisao, em: new Date().toISOString() }
    : { nip, tipo: "OFICIAL", divisao, em: new Date().toISOString() };

  const ok = await store.castVote(nip, info, fields);
  if (!ok) return send(res, 409, { error: `O NIP ${formatNip(nip)} já votou.` });
  send(res, 200, { ok: true });
});
