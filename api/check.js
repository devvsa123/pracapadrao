// Passo 1 do eleitor: identifica o NIP (da relação ou oficial) e verifica se já votou.
import { BY_NIP, normalizeNip, formatNip, CATEGORIES } from "../lib/roster.js";
import { getStore } from "../lib/store.js";
import { send, readBody, wrap } from "../lib/http.js";

export default wrap(async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Método não permitido" });
  const { nip: raw } = await readBody(req);
  const nip = normalizeNip(raw);
  if (nip.length !== 8) return send(res, 400, { error: "NIP inválido. Informe os 8 dígitos (ex.: 12.3456.78)." });

  const store = getStore();
  if (!(await store.isOpen())) return send(res, 403, { error: "A votação está encerrada." });
  if (await store.hasVoted(nip)) return send(res, 409, { error: `O NIP ${formatNip(nip)} já votou.` });

  const p = BY_NIP.get(nip);
  if (p) {
    const cat = CATEGORIES.find((c) => c.id === p.cat);
    return send(res, 200, { nip, nipFmt: formatNip(nip), tipo: "LISTA", nome: p.nome, posto: p.posto, esp: p.esp, catLabel: cat.label });
  }
  send(res, 200, { nip, nipFmt: formatNip(nip), tipo: "OFICIAL" });
});
