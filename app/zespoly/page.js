'use client';
import { useState } from 'react';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { NowyProjekt } from '@/components/okna.js';
import { Ciemny } from '@/components/wspolne.js';
import { widoczne, zgody, aktywne } from '@/lib/logika.js';
import { Table, TPanel, Two, Badge, Btn, Pusto, SBtn } from '@/components/ui.js';
export default function Zespoly() {
  const { s } = useApp(); const [okno, setOkno] = useState(false); const l = widoczne(s).filter((p) => s.ja.osobaId); const KOL = { Zatwierdzony: 'g', 'Czeka na decyzję': 'a', 'Zwrócony do poprawy': 'r', Odrzucony: 'r' }; const adres = (p) => (p.autorId === s.ja.osobaId ? `/zespoly/${p.id}` : `/projekty/${p.id}`);
  return <Ekran t="Moje zespoły" sub="Twoje propozycje i projekty, do których należysz" acts={s.ja.osobaId && <Btn k="p" i="plus" onClick={() => setOkno(true)}>Zaproponuj zespół</Btn>}>{l.length ? <TPanel><Table label="Moje zespoły" minw={680} klucze={l.map((p) => p.id)} cols={[['Projekt', 38], ['Twoja rola', 22], ['Zgody', 10], ['Stan zespołu', 18], ['', 12]]} rows={l.map((p) => [<Two key="a" a={<Ciemny w={600} href={adres(p)}>{p.nazwa}</Ciemny>} b={p.temat} />, p.role.find((r) => aktywne(s, p.id, r.id)?.osobaId === s.ja.osobaId)?.krotko || 'Autor propozycji', `${zgody(s, p)} z ${p.role.length}`, <Badge key="b" k={KOL[p.zespol.stan] || 'n'}>{p.zespol.stan === 'W trakcie kompletowania' ? 'Kompletowanie' : p.zespol.stan}</Badge>, <SBtn key="c" href={adres(p)}>Otwórz</SBtn>])} /></TPanel> : <Pusto t="Nie należysz jeszcze do żadnego zespołu">Wybierz nabór i zaproponuj własny zespół.</Pusto>}{okno && <NowyProjekt close={() => setOkno(false)} />}</Ekran>;
}
