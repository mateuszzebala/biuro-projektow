'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export async function wyslij(url, dane) {
  try { const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dane || {}) }); const w = await r.json(); return { ...w, status: r.status }; }
  catch { return { blad: 'Brak połączenia z serwerem. Spróbuj ponownie.', status: 0 }; }
}
const doLogowania = () => { window.location.href = '/logowanie'; };

export function Dostawca({ poczatek, children }) {
  const [stan, setStan] = useState(poczatek);
  const [info, setInfo] = useState(null);
  // Zmiany innych osób pojawiają się po powrocie do karty i co 15 sekund.
  useEffect(() => {
    if (!poczatek) return undefined;
    const odswiez = async () => { if (document.hidden) return; try { const r = await fetch('/api/stan'); if (r.status === 401) doLogowania(); else if (r.ok) setStan(await r.json()); } catch {} };
    const t = setInterval(odswiez, 15000); window.addEventListener('focus', odswiez); return () => { clearInterval(t); window.removeEventListener('focus', odswiez); };
  }, [poczatek]);
  useEffect(() => { if (!info) return undefined; const t = setTimeout(() => setInfo(null), 8000); return () => clearTimeout(t); }, [info]);
  const akcja = useCallback(async (nazwa, dane) => {
    const w = await wyslij('/api/akcja', { nazwa, dane }); if (w.status === 401) { doLogowania(); return { ok: false }; }
    if (w.blad) { setInfo({ ok: false, t: w.blad }); return { ok: false, blad: w.blad }; }
    setStan(w.stan); const x = typeof w.wynik === 'string' ? { t: w.wynik } : w.wynik; setInfo(x?.t ? { ok: true, ...x } : null); return { ok: true, wynik: w.wynik };
  }, []);
  return <Ctx.Provider value={{ s: stan, akcja, info, setInfo }}>{children}</Ctx.Provider>;
}
