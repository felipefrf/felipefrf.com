// MedAlvo's numbers, one source: medalvo-numeros.json, refreshed from
// medalvo.com.br before every build (scripts/medalvo-numeros.mjs). Nothing
// here is typed by hand, so a number on the site is never older than the build.
import n from './medalvo-numeros.json';
import type { Lang } from '../i18n/ui';

export const medalvoNumbers = n;

const locale = (lang: Lang) => (lang === 'pt' ? 'pt-BR' : 'en-US');

/** 490053 -> "490,053" / "490.053" */
export const fmt = (x: number, lang: Lang) => new Intl.NumberFormat(locale(lang)).format(x);

/** 490053 -> "490k" / "490 mil" */
export const compact = (x: number, lang: Lang) =>
  lang === 'pt' ? `${Math.floor(x / 1000)} mil` : `${Math.floor(x / 1000)}k`;

/** "2026-11-10" -> "Nov 10" / "10 nov" (dates are calendar days, so read them in UTC) */
export const day = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'short', timeZone: 'UTC' })
    .format(new Date(iso + 'T00:00:00Z'))
    .replace('.', '')
    .replace(' de ', ' ');

/** Share with a commented solution, rounded down so it never overstates: 99.89 -> "99.8%" */
export const solvedShare = (lang: Lang) => {
  const pct = Math.floor((n.com_resolucao / n.questoes) * 1000) / 10;
  return (lang === 'pt' ? pct.toFixed(1).replace('.', ',') : pct.toFixed(1)) + '%';
};

const first = n.historico[0];
/** Growth since the first day on record, to one decimal: 490053 / 189157 = 2.59 -> "2.6×" / "2,6×" */
export const growth = (lang: Lang) => {
  const g = (n.questoes / first.questoes).toFixed(1);
  return (lang === 'pt' ? g.replace('.', ',') : g) + '×';
};
export const since = first;
/** Days from the first day on record to today's numbers. */
export const sinceDays = Math.round((Date.parse(n.data) - Date.parse(first.data)) / 86_400_000);

export const stores = {
  appStore: 'https://apps.apple.com/br/app/medalvo/id6837800964',
  googlePlay: 'https://play.google.com/store/apps/details?id=br.com.medalvo.app',
  chatgpt: 'https://medalvo.com.br/chatgpt/',
};
