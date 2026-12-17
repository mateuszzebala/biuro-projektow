'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp, wyslij } from '@/lib/store.js';
import { widoczne, doDecyzji, statusNaboru, statusZaproszenia } from '@/lib/logika.js';
import { css, Nic, Znak, Av, Two, Menu, Note, Row, G, K, M, L, BG } from './ui.js';

export const naLink = (token) => `${window.location.origin}/odpowiedz/${token}`;
export function useKopiuj() { const { setInfo } = useApp(); return async (token) => { const u = naLink(token); try { await navigator.clipboard.writeText(u); setInfo({ ok: true, t: 'Skopiowano link. Wyślij go tej osobie.' }); } catch { setInfo({ ok: true, t: `Link: ${u}` }); } }; }
const MENU = {
  biuro: (s) => [['Pulpit', 'home', '/', ''], ['Nabory', 'call', '/nabory', s.nabory.filter((n) => statusNaboru(n, s.dzis) !== 'Zamknięty').length], ['Naukowcy', 'users', '/naukowcy', ''], ['Zaproszenia', 'mail', '/zaproszenia', bez(s)], ['Projekty', 'cols', '/projekty', ''], ['Dokumenty', 'file', '/dokumenty', '']],
  koordynator: (s) => [['Pulpit', 'home', '/', ''], ['Do zatwierdzenia', 'check', '/zatwierdzanie', doDecyzji(s).length], ['Nabory', 'call', '/nabory', ''], ['Naukowcy', 'users', '/naukowcy', ''], ['Projekty', 'cols', '/projekty', ''], ['Dokumenty', 'file', '/dokumenty', '']],
  naukowiec: (s) => [['Mój profil', 'user', '/profil', ''], ['Nabory', 'call', '/nabory', ''], ['Moje zespoły', 'users', '/zespoly', ''], ['Zaproszenia', 'mail', '/zaproszenia', s.zaproszenia.filter((z) => z.osobaId === s.ja.osobaId && statusZaproszenia(z, s.dzis) === 'Brak odpowiedzi').length]],
};
const bez = (s) => { const w = new Set(widoczne(s).filter((p) => !p.autorId && p.etap === 'Przygotowanie').map((p) => p.id)); return s.zaproszenia.filter((z) => w.has(z.projektId) && ['Brak odpowiedzi', 'Pytanie'].includes(statusZaproszenia(z, s.dzis))).length; };

export default function Rama({ children }) {
  const { s, info, setInfo } = useApp(); const kopiuj = useKopiuj(); const sc = usePathname();
  const toast = info && <div className="toast" role="status"><Note k={info.ok ? 'g' : 'r'} i={info.ok ? 'ok' : 'warn'}><Row g={14}><span>{info.t}</span>{info.href && (info.href.startsWith('/odpowiedz/') ? <button type="button" onClick={() => kopiuj(info.href.split('/').pop())} style={css(`border: 0; background: transparent; padding: 0; color: ${G}; font-size: 13px; font-weight: 600`)}>{info.label}</button> : <Link href={info.href} onClick={() => setInfo(null)} style={css('font-weight: 600')}>{info.label}</Link>)}</Row></Note></div>;
  if (sc === '/logowanie' || sc.startsWith('/odpowiedz/')) return children;
  if (!s) return null;
  const wyloguj = async () => { await wyslij('/api/wylogowanie'); window.location.href = '/logowanie'; };
  return <div style={css(`min-height: 100vh; display: flex; flex-wrap: wrap; background: ${BG}; color: ${K}; font-family: 'Inter', sans-serif; font-size: 15px; line-height: 1.5`)}>
    <aside style={css('flex: 1 1 232px; box-sizing: border-box; padding: 20px 14px; display: flex; flex-direction: column; gap: 28px')}>
      <div style={css('display: flex; align-items: center; gap: 11px; padding: 0 6px; font-size: 15px; font-weight: 600')}><Znak />Biuro projektów</div>
      <nav aria-label="Menu główne" style={css('display: flex; flex-direction: column; gap: 4px')}>{MENU[s.ja.rola](s).map(([t, i, href, c]) => { const a = href === '/' ? sc === '/' : sc.startsWith(href); return <Link key={t} href={href} className="nav" aria-current={a ? 'page' : undefined} style={css(`display: flex; align-items: center; gap: 12px; height: 42px; padding: 0 12px; border-radius: 9px; font-size: 15px; font-weight: ${a ? 600 : 500}; color: ${a ? K : '#3F4B45'}; ${a ? 'background: #FFFFFF; box-shadow: 0 0 0 1px rgba(20,50,35,.07), 0 1px 3px rgba(20,50,35,.10)' : ''}`)}><Nic k={i} on={a} />{t}{c ? <span style={css(`margin-left: auto; font-size: 13px; font-weight: 500; color: ${a ? G : M}`)}>{c}</span> : null}</Link>; })}</nav>
      <div style={css('margin-top: auto; padding: 0 6px')}><Menu l={`Konto: ${s.ja.nazwa}`} items={[s.ja.rola === 'naukowiec' && ['Mój profil', '/profil'], ['Wyloguj się', wyloguj]]} x={`display: flex; align-items: center; gap: 11px; padding: 0; border: 0; background: transparent; text-align: left; color: ${K}; font-size: 14px; font-weight: 500; line-height: 1.35`}><Av n={s.ja.nazwa} s={34} /><Two a={s.ja.nazwa} b={s.ja.opis} /></Menu></div>
    </aside>
    <div style={css('flex: 999 1 720px; min-width: 0; box-sizing: border-box; padding: 8px 8px 8px 0; display: flex')}>
      <div style={css('flex: 1; min-width: 0; background: #FFFFFF; border-radius: 12px; box-shadow: 0 0 0 1px rgba(20,50,35,.08), 0 2px 8px rgba(20,50,35,.06); overflow: hidden; display: flex; flex-direction: column')}>{children}</div></div>{toast}
  </div>;
}
// Nagłówek i treść ekranu.
export function Ekran({ back, t, sub, acts, tabs, pre, meta, children }) {
  return <><title>{`${t} | Biuro projektów`}</title><header style={css(`border-bottom: 1px solid ${L}; padding: 28px 28px 0; display: flex; flex-direction: column; gap: 14px`)}>{back && <Link href={back[1]} style={css(`font-size: 14px; color: ${M}`)}>← {back[0]}</Link>}
    <div style={css('display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px')}><div style={css('display: flex; align-items: center; gap: 16px; min-width: 0')}>{pre}<div style={css('display: flex; flex-direction: column; gap: 4px')}><div style={css('display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px')}><h1 style={css('margin: 0; font-size: 26px; font-weight: 600; line-height: 1.3; letter-spacing: -0.015em')}>{t}</h1>{meta}</div><p style={css(`margin: 0; font-size: 14px; color: ${M}`)}>{sub}</p></div></div><Row>{acts}</Row></div>
    {tabs || <div style={css('height: 10px')} />}</header>
    <main style={css('display: flex; flex-direction: column; flex: 1 1 auto')}>{children}</main></>;
}
