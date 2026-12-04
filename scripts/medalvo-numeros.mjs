// Pulls MedAlvo's public numbers before the build, so the site never shows a
// stale count. medalvo.com.br regenerates both files from production every day:
//   /numeros.json            today's numbers
//   /numeros-historico.json  one row per day, the growth curve
// If the fetch fails or the data looks wrong, the last snapshot in
// src/data/medalvo-numeros.json stays as it is and the build goes on.
import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../src/data/medalvo-numeros.json', import.meta.url);
const BASE = 'https://medalvo.com.br';

async function getJson(path) {
  const res = await fetch(BASE + path, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json(); // the SPA fallback serves HTML, which throws here
}

const okNumber = (x) => Number.isInteger(x) && x > 0;

try {
  const old = JSON.parse(await readFile(OUT, 'utf8'));
  const [n, hist] = await Promise.all([getJson('/numeros.json'), getJson('/numeros-historico.json')]);
  const fields = ['questoes', 'residencia', 'com_resolucao', 'provas_residencia', 'instituicoes_residencia'];
  if (!fields.every((k) => okNumber(n[k])) || !/^\d{4}-\d{2}-\d{2}$/.test(n.data)) throw new Error('numeros.json: unexpected shape');
  if (!Array.isArray(hist) || hist.length < 2 || !hist.every((r) => okNumber(r.questoes) && r.data)) throw new Error('numeros-historico.json: unexpected shape');
  // A count that suddenly halves is a bad export, not news: keep the snapshot.
  if (n.questoes < old.questoes * 0.8) throw new Error(`questoes fell from ${old.questoes} to ${n.questoes}`);

  const snapshot = {
    data: n.data,
    ...Object.fromEntries(fields.map((k) => [k, n[k]])),
    historico: hist.map(({ data, questoes, residencia }) => ({ data, questoes, residencia })),
  };
  await writeFile(OUT, JSON.stringify(snapshot, null, 1) + '\n');
  console.log(`[medalvo] ${n.questoes} questions (${n.data}), ${hist.length} days of history`);
} catch (err) {
  console.warn(`[medalvo] keeping the last snapshot: ${err.message}`);
}
