// llms.txt, with MedAlvo's numbers filled in at build time from the same
// snapshot the page uses (src/data/medalvo-numeros.json).
import type { APIRoute } from 'astro';
import template from '../data/llms.txt?raw';
import { medalvoNumbers as N, fmt, day, growth, since, solvedShare } from '../data/medalvo';

const values: Record<string, string> = {
  questoes: fmt(N.questoes, 'en'),
  residencia: fmt(N.residencia, 'en'),
  provas: fmt(N.provas_residencia, 'en'),
  instituicoes: fmt(N.instituicoes_residencia, 'en'),
  resolucao: solvedShare('en'),
  growth: growth('en'),
  since: `${day(since.data, 'en')} ${since.data.slice(0, 4)} (${fmt(since.questoes, 'en')})`,
  data: N.data,
};

export const GET: APIRoute = () =>
  new Response(template.replace(/\{\{(\w+)\}\}/g, (_, k: string) => values[k] ?? ''), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
