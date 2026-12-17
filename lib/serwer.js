// Kod tylko dla serwera: zapis danych w pliku, konta i sesje.
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { cookies } from 'next/headers';
import { stanPoczatkowy } from './dane.js';
import { KONTA } from './konta.js';
import { wykonaj, widokDla, widokLinku, BladReguly } from './logika.js';
import { dodajDni, dniMiedzy } from './tekst.js';

const KATALOG = path.resolve(/* turbopackIgnore: true */ process.env.DANE_KATALOG || 'data');
const PLIK = path.join(KATALOG, 'baza.json');
const CIASTKO = 'sesja'; const WAZNOSC = 12 * 3600 * 1000;
const losowy = (n = 16) => randomBytes(n).toString('hex');
const skrotSesji = (t) => createHash('sha256').update(t).digest('hex');

// DATA_APLIKACJI (RRRR-MM-DD) pozwala sprawdzić np. wygasanie linków bez czekania.
export const dzisiaj = () => process.env.DATA_APLIKACJI || new Intl.DateTimeFormat('sv', { timeZone: 'Europe/Warsaw' }).format(new Date());

// Dane startowe opisują 16.12.2026. Przy późniejszym pierwszym uruchomieniu daty przesuwają się tak, żeby terminy nie były już po czasie.
const START = '2026-12-16';
function nowaBaza() {
  let s = stanPoczatkowy(); const n = dniMiedzy(START, dzisiaj());
  if (n > 5) s = JSON.parse(JSON.stringify(s), (_, v) => (typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && v >= '2026-06-01' ? dodajDni(v, n) : v));
  for (const z of s.zaproszenia) z.token = z.status === 'Szkic' ? '' : losowy();
  return { ...s, sesje: [] };
}
function zapisz({ konta, ...b }) { fs.mkdirSync(KATALOG, { recursive: true }); const t = `${PLIK}.${process.pid}.tmp`; fs.writeFileSync(t, JSON.stringify(b, null, 1), { mode: 0o600 }); fs.renameSync(t, PLIK); }
// Odczyt i zapis są synchroniczne, więc dwa żądania nie nadpiszą sobie zmian.
function wczytaj() { if (!fs.existsSync(PLIK)) zapisz(nowaBaza()); const b = JSON.parse(fs.readFileSync(PLIK, 'utf8')); b.dzis = dzisiaj(); b.konta = KONTA; return b; }

const proby = globalThis.__proby || (globalThis.__proby = new Map());
export async function zaloguj(email, haslo) {
  const e = String(email || '').trim().toLowerCase(); const teraz = Date.now();
  const p = (proby.get(e) || []).filter((t) => teraz - t < 60000); if (p.length >= 8) return { blad: 'Za dużo prób. Spróbuj ponownie za minutę.', status: 429 };
  const b = wczytaj(); const k = b.konta.find((x) => x.email === e); const wzor = k || b.konta[0];
  const ok = timingSafeEqual(scryptSync(String(haslo || '').slice(0, 200), wzor.sol, 64), Buffer.from(wzor.skrot, 'hex')) && Boolean(k);
  if (!ok) { proby.set(e, [...p, teraz]); return { blad: 'Nieprawidłowy adres e-mail lub hasło.', status: 401 }; }
  proby.delete(e); const t = losowy(32);
  b.sesje = b.sesje.filter((x) => x.do > teraz); b.sesje.push({ id: skrotSesji(t), email: e, do: teraz + WAZNOSC }); zapisz(b);
  (await cookies()).set(CIASTKO, t, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: WAZNOSC / 1000 }); return { ok: true };
}
export async function wyloguj() { const c = await cookies(); const t = c.get(CIASTKO)?.value; if (t) { const b = wczytaj(); b.sesje = b.sesje.filter((x) => x.id !== skrotSesji(t)); zapisz(b); } c.delete(CIASTKO); }
async function sesja(b) {
  const t = (await cookies()).get(CIASTKO)?.value; if (!t) return null; const x = b.sesje.find((y) => y.id === skrotSesji(t) && y.do > Date.now()); const k = x && b.konta.find((y) => y.email === x.email);
  return k ? { rola: k.rola, nazwa: k.nazwa, opis: k.opis, osobaId: k.osobaId || null, email: k.email } : null;
}
export async function stanSesji() { const b = wczytaj(); const ja = await sesja(b); return ja ? widokDla(b, ja) : null; }
export async function wykonajAkcje(nazwa, dane) {
  const b = wczytaj(); const ja = await sesja(b); if (!ja) return { blad: 'Zaloguj się ponownie.', status: 401 };
  const czyste = { ...dane }; delete czyste.token; if (nazwa === 'zapros') czyste.token = losowy();
  return bezpiecznie(() => { const { stan, wynik } = wykonaj(b, nazwa, czyste, ja); delete stan.ja; zapisz(stan); return { wynik, stan: widokDla(stan, ja) }; });
}
export function linkOdczyt(token, licz) { const b = wczytaj(); const z = b.zaproszenia.find((x) => x.token && x.token === token); if (!z) return null; if (licz) { z.otwarto += 1; zapisz(b); } return widokLinku(b, token); }
export function linkOdpowiedz(token, { wybor, tekst }) { const b = wczytaj(); return bezpiecznie(() => { const { stan } = wykonaj(b, 'odpowiedz', { token: String(token), wybor, tekst }, { rola: 'gosc', nazwa: '' }); delete stan.ja; zapisz(stan); return { widok: widokLinku(stan, token) }; }); }
// Pliki dokumentów: zapis po sprawdzeniu sesji, typu i rozmiaru, odczyt tylko dla osób, które widzą dokument.
const TYPY = { docx: 'DOCX', xlsx: 'XLSX', pdf: 'PDF' }; const LIMIT = 15 * 1024 * 1024;
export async function zapiszPlik(req) {
  const o = req.headers.get('origin'); if (!o || new URL(o).host !== req.headers.get('host')) return { blad: 'Nieprawidłowe żądanie.', status: 400 };
  const ja = await sesja(wczytaj()); if (!ja) return { blad: 'Zaloguj się ponownie.', status: 401 }; if (ja.rola === 'koordynator') return { blad: 'Ta rola nie dodaje dokumentów.', status: 403 };
  if (Number(req.headers.get('content-length') || 0) > LIMIT + 10000) return { blad: 'Plik może mieć najwyżej 15 MB.', status: 413 };
  let f; try { f = (await req.formData()).get('plik'); } catch { return { blad: 'Nie udało się odczytać pliku.', status: 400 }; } if (!f || typeof f === 'string') return { blad: 'Wybierz plik.', status: 400 };
  const typ = TYPY[f.name.split('.').pop().toLowerCase()]; if (!typ) return { blad: 'Dodaj plik DOCX, XLSX lub PDF.', status: 400 }; if (!f.size || f.size > LIMIT) return { blad: 'Plik może mieć najwyżej 15 MB i nie może być pusty.', status: 400 };
  const id = losowy(); fs.mkdirSync(path.join(KATALOG, 'pliki'), { recursive: true }); fs.writeFileSync(path.join(KATALOG, 'pliki', id), Buffer.from(await f.arrayBuffer()), { mode: 0o600 }); return { plikId: id, nazwaPliku: f.name, typ };
}
export async function odczytajPlik(dokId) {
  const b = wczytaj(); const ja = await sesja(b); const d = ja && widokDla(b, ja).dokumenty.find((x) => x.id === dokId); const p = d?.plikId && path.join(KATALOG, 'pliki', d.plikId); if (!p || !fs.existsSync(p)) return new Response('Nie znaleziono pliku.', { status: 404 });
  return new Response(fs.readFileSync(p), { headers: { 'content-type': 'application/octet-stream', 'content-disposition': `attachment; filename*=UTF-8''${encodeURIComponent(d.nazwaPliku)}`, 'x-content-type-options': 'nosniff', 'cache-control': 'no-store' } });
}
function bezpiecznie(f) { try { return f(); } catch (e) { if (e instanceof BladReguly) return { blad: e.message, status: 400 }; if (e instanceof TypeError) return { blad: 'Nieprawidłowe dane.', status: 400 }; throw e; } }

// Żądania zmieniające dane przyjmujemy tylko z tej samej strony.
export async function tresc(req) {
  const o = req.headers.get('origin'); if (o && new URL(o).host !== req.headers.get('host')) return null;
  if (!req.headers.get('content-type')?.includes('application/json')) return null; const t = await req.text(); if (t.length > 200000) return null;
  try { const x = JSON.parse(t); return x && typeof x === 'object' ? x : null; } catch { return null; }
}
export const odp = (w) => Response.json(w || { blad: 'Nieprawidłowe żądanie.' }, { status: w ? w.status || 200 : 400, headers: { 'cache-control': 'no-store' } });
