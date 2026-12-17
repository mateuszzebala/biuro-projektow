// Pomocnicze funkcje do polskich tekstów i dat.
export const norm = (t) => t.trim().toLocaleLowerCase('pl');
export const slowaZ = (t) => [...new Set(t.split(',').map(norm).filter(Boolean))];
export const odm = (n, jeden, kilka, wiele) => (n === 1 ? jeden : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? kilka : wiele);
export const ile = (n, ...f) => `${n} ${odm(n, ...f)}`;
export const mala = (t) => (/^[A-ZĄĆĘŁŃÓŚŹŻ]{2}/.test(t) ? t : t.charAt(0).toLocaleLowerCase('pl') + t.slice(1));
export const pl = (o, k, m) => (o?.plec === 'k' ? k : m);

const D = (d) => new Date(`${d}T12:00:00Z`);
export const dodajDni = (d, n) => { const x = D(d); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
export const dniMiedzy = (a, b) => Math.round((D(b) - D(a)) / 864e5);
export const dataPl = (d) => (d ? d.split('-').reverse().map((x, i) => (i ? x : String(Number(x)))).join('.') : '');
export const dzienMies = (d) => dataPl(d).split('.').slice(0, 2).join('.');
export const dataDluga = (d) => { const t = new Intl.DateTimeFormat('pl', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(D(d)); return t.charAt(0).toUpperCase() + t.slice(1); };
export const MIES = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
export const zaDni = (dzis, d) => { const n = dniMiedzy(dzis, d); return n === 0 ? 'dziś' : n < 0 ? 'po terminie' : `za ${ile(n, 'dzień', 'dni', 'dni')}`; };

// Proste dopasowanie odmiany: „ryzyko” znajduje „ryzyka”, a „zbiornik” znajduje „zbiorników”.
const bezZnakow = (t) => norm(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
const rdzen = (t) => { const b = bezZnakow(t); return b.length > 4 ? b.replace(/(ami|ach|owi|ego|emu|ych|ich|om|ow|ej|ie|[aeiouy])$/, (m) => (b.length - m.length >= 4 ? '' : m)) : b; };
const ZNAK = /[\p{L}\p{N}]+/gu;
export const slowoPasuje = (szukane, slowo) => { const r = rdzen(szukane); const w = bezZnakow(slowo); return r.length < 4 ? w === bezZnakow(szukane) : w.startsWith(r) && w.length - r.length <= 3; };
export const frazaPasuje = (a, b) => { const x = a.match(ZNAK) || []; const y = b.match(ZNAK) || []; return x.length > 0 && x.length === y.length && x.every((s, i) => slowoPasuje(s, y[i]) || slowoPasuje(y[i], s)); };
export const tokeny = (t) => t.match(ZNAK) || [];
// Dzieli tekst na fragmenty i oznacza te, które pasują do zapytania.
export function podziel(tekst, szukane) {
  const wynik = []; let i = 0;
  for (const m of tekst.matchAll(ZNAK)) {
    if (!szukane.some((q) => slowoPasuje(q, m[0]))) continue;
    if (m.index > i) wynik.push({ t: tekst.slice(i, m.index) });
    wynik.push({ t: m[0], on: true }); i = m.index + m[0].length;
  }
  if (i < tekst.length) wynik.push({ t: tekst.slice(i) });
  return wynik;
}
