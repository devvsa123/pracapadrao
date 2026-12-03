// Armazenamento: Upstash Redis (integração do Marketplace da Vercel).
// Sem variáveis de ambiente e fora da Vercel, usa memória (apenas para teste local).
//
// Chaves:
//   pp:voters   hash  NIP -> JSON {nip, tipo, nome, posto, cat, divisao, em}   (quem votou, SEM o voto)
//   pp:tally    hash  "CAT|DIVISAO|NIP_CANDIDATO" -> contagem               (votos, SEM quem votou)
//   pp:divisions      JSON array com as divisões
//   pp:open           "1" aberta / "0" encerrada
//
// Como o registro de quem votou e a contagem ficam separados, não é possível
// saber em quem cada pessoa votou — nem o admin.

import { Redis } from "@upstash/redis";

const K = { voters: "pp:voters", tally: "pp:tally", divisions: "pp:divisions", open: "pp:open" };

// Lua: registra o eleitor só se ainda não votou e, na mesma operação atômica, soma os votos.
const VOTE_LUA = `
if redis.call('HSETNX', KEYS[1], ARGV[1], ARGV[2]) == 0 then return 0 end
for i = 3, #ARGV do redis.call('HINCRBY', KEYS[2], ARGV[i], 1) end
return 1
`;

function redisFromEnv() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token, automaticDeserialization: false });
}

function parse(v, fallback) {
  if (v == null) return fallback;
  if (typeof v !== "string") return v;
  try { return JSON.parse(v); } catch { return fallback; }
}

// HGETALL pode vir como objeto {campo: valor} ou como lista [campo, valor, campo, valor...].
function hashToObject(h) {
  if (!h) return {};
  if (!Array.isArray(h)) return h;
  const o = {};
  for (let i = 0; i + 1 < h.length; i += 2) o[h[i]] = h[i + 1];
  return o;
}

function redisStore(r) {
  return {
    async getDivisions() { return parse(await r.get(K.divisions), []); },
    async setDivisions(list) { await r.set(K.divisions, JSON.stringify(list)); },
    async isOpen() { return (await r.get(K.open)) !== "0"; },
    async setOpen(v) { await r.set(K.open, v ? "1" : "0"); },
    async hasVoted(nip) { return (await r.hexists(K.voters, nip)) === 1; },
    async castVote(nip, info, fields) {
      const res = await r.eval(VOTE_LUA, [K.voters, K.tally], [nip, JSON.stringify(info), ...fields]);
      return Number(res) === 1;
    },
    async getVoters() {
      const h = hashToObject(await r.hgetall(K.voters));
      return Object.values(h).map((v) => parse(v, null)).filter((v) => v && typeof v === "object" && v.nip);
    },
    async getTally() {
      const h = hashToObject(await r.hgetall(K.tally));
      return Object.fromEntries(Object.entries(h).map(([k, v]) => [k, Number(v)]));
    },
    async reset() { await r.del(K.voters, K.tally); },
  };
}

function memoryStore() {
  const m = globalThis.__ppMem || (globalThis.__ppMem = { voters: {}, tally: {}, divisions: [], open: true });
  return {
    async getDivisions() { return [...m.divisions]; },
    async setDivisions(list) { m.divisions = [...list]; },
    async isOpen() { return m.open; },
    async setOpen(v) { m.open = !!v; },
    async hasVoted(nip) { return nip in m.voters; },
    async castVote(nip, info, fields) {
      if (nip in m.voters) return false;
      m.voters[nip] = info;
      for (const f of fields) m.tally[f] = (m.tally[f] || 0) + 1;
      return true;
    },
    async getVoters() { return Object.values(m.voters); },
    async getTally() { return { ...m.tally }; },
    async reset() { m.voters = {}; m.tally = {}; },
  };
}

let cached;
export function getStore() {
  if (cached) return cached;
  const r = redisFromEnv();
  if (r) return (cached = redisStore(r));
  if (process.env.VERCEL) {
    throw new Error("Banco de dados não configurado. Conecte um Upstash Redis ao projeto na Vercel (Storage).");
  }
  return (cached = memoryStore());
}
