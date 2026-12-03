// Dados públicos para montar a cédula: candidatos por categoria, divisões e status.
import { CATEGORIES, ROSTER, formatNip } from "../lib/roster.js";
import { getStore } from "../lib/store.js";
import { send, wrap } from "../lib/http.js";

export default wrap(async (req, res) => {
  const store = getStore();
  const [divisions, open] = await Promise.all([store.getDivisions(), store.isOpen()]);
  const categories = CATEGORIES.map((c) => ({
    ...c,
    candidates: ROSTER.filter((p) => p.cat === c.id).map((p) => ({
      nip: p.nip, nipFmt: formatNip(p.nip), posto: p.posto, esp: p.esp, nome: p.nome,
    })),
  }));
  send(res, 200, { categories, divisions, open });
});
