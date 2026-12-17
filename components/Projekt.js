'use client';
import { useState } from 'react';
import { useApp } from '@/lib/store.js';
import { projektZ, mozeProwadzic, komplet, widoczne } from '@/lib/logika.js';
import { dataPl } from '@/lib/tekst.js';
import { Ekran } from './Rama.js';
import { Zglos } from './okna.js';
import { Btn, Tabs, Pusto, Badge, Lk } from './ui.js';

export function useProjekt(id) { const { s } = useApp(); const p = projektZ(s, id); return p && widoczne(s).some((x) => x.id === id) ? p : null; }
export const Brak = ({ t = 'Nie znaleziono projektu' }) => <Ekran t={t} sub="Mógł zostać usunięty albo nie masz do niego dostępu."><Pusto t="Wróć do listy"><Lk href="/">Przejdź na stronę główną</Lk></Pusto></Ekran>;
// Wspólny nagłówek czterech ekranów projektu.
export default function Projekt({ p, on, acts, children }) {
  const { s } = useApp(); const [okno, setOkno] = useState(false); const b = `/projekty/${p.id}`; const n = s.nabory.find((x) => x.id === p.naborId); const z = p.zespol.stan;
  const prowadzi = mozeProwadzic(s, p) && p.etap === 'Przygotowanie'; const gotowy = komplet(s, p);
  const przekaz = prowadzi && (on === 'Przegląd' || on === 'Dobór zespołu') && (z === 'Czeka na decyzję' ? <Badge k="a" i="clock">Czeka na decyzję koordynatorki</Badge> : z === 'Zatwierdzony' ? <Badge k="g" i="ok">Zespół zatwierdzony</Badge> : <Btn k={gotowy ? 'p' : 'x'} i={gotowy ? undefined : 'lock'} disabled={!gotowy} title={gotowy ? undefined : 'Najpierw każda osoba musi wyrazić zgodę'} onClick={() => setOkno(true)}>Przekaż do zatwierdzenia</Btn>);
  return <Ekran back={['Projekty', '/projekty']} t={p.nazwa} sub={n ? `Termin naboru: ${dataPl(n.termin) || 'nieznany'}` : p.naborOpis} acts={<>{acts}{przekaz}</>} tabs={<Tabs on={on} items={[['Przegląd', '', b], ['Dobór zespołu', '', `${b}/dobor`], ['Zaproszenia', '', `${b}/zaproszenia`], ['Dokumenty', '', `${b}/dokumenty`]]} />}>{children}{okno && <Zglos p={p} close={() => setOkno(false)} />}</Ekran>;
}
