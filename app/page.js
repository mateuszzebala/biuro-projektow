'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { NowyProjekt, DodajDokument, Odpisz } from '@/components/okna.js';
import { sprawy, widoczne, statusNaboru, osobaZ, doDecyzji } from '@/lib/logika.js';
import { dataDluga, dataPl, dzienMies, dniMiedzy, ile, MIES, zaDni, pl } from '@/lib/tekst.js';
import { Wynik, Ciemny as Lk2 } from '@/components/wspolne.js';
import { css, TPanel, Panel, Table, Cols, H2, Sm, Two, Lk, Badge, SBtn, Btn, Etap, Nabor, Pusto, L, M } from '@/components/ui.js';

const termin = (s, p) => { const n = s.nabory.find((x) => x.id === p.naborId); if (p.etap === 'Przygotowanie') return dataPl(n?.termin) || 'Nieznany'; if (p.etap === 'Ocena') return p.wynik.dalej ? `II etap, ${p.wynik.dalej}` : 'Nieznany'; return p.raport ? `Raport ${dataPl(p.raport)}` : p.lata || 'Nieznany'; };

export default function Pulpit() {
  const { s, akcja } = useApp(); const r = useRouter(); const [okno, setOkno] = useState(null); const rola = s.ja.rola;
  useEffect(() => { if (rola === 'naukowiec') r.replace('/profil'); }, [rola, r]); if (rola === 'naukowiec') return null;
  const biuro = rola === 'biuro'; const zam = () => setOkno(null);
  const lista = biuro ? sprawy(s).map((x) => {
    const b = x.pilne === 'dzis' ? <Badge k="r">Dziś</Badge> : x.do ? <Badge k="a">Do {dzienMies(x.do)}</Badge> : <Badge>Bez terminu</Badge>;
    const d = { szkic: ['Otwórz szkic', `/projekty/${x.p?.id}/zaproszenia`], dobor: ['Dobierz', `/projekty/${x.p?.id}/dobor`], zglos: ['Przekaż', `/projekty/${x.p?.id}`], etap: ['Otwórz', `/projekty/${x.p?.id}`], udzial: ['Sprawdź', `/naukowcy/${x.o2?.id}`], przypomnij: ['Przypomnij', () => akcja('przypomnij', { id: x.z.id })], pytanie: ['Odpowiedz', () => setOkno(<Odpisz z={x.z} close={zam} />)], wynik: ['Dodaj plik', () => setOkno(<DodajDokument projektId={x.p.id} rodzaj="Recenzja" close={zam} />)] }[x.typ];
    return [<Two key="a" a={x.t} b={x.o === 'czas' ? `Brak odpowiedzi od ${dniMiedzy(x.z.wyslano, s.dzis) === 1 ? '1 dnia' : `${dniMiedzy(x.z.wyslano, s.dzis)} dni`}` : x.o} />, x.p ? <Lk key="b" href={`/projekty/${x.p.id}`}>{x.p.nazwa}</Lk> : x.nazwa, b, typeof d[1] === 'string' ? <SBtn key="c" href={d[1]}>{d[0]}</SBtn> : <SBtn key="c" onClick={d[1]}>{d[0]}</SBtn>];
  }) : doDecyzji(s).map((p) => [<Two key="a" a={`Zdecyduj o zespole projektu „${p.nazwa}”`} b={`${osobaZ(s, p.zespol.zglosilId) ? pl(osobaZ(s, p.zespol.zglosilId), 'Zgłosiła', 'Zgłosił') : 'Zgłoszenie:'} ${p.zespol.zglosil}, ${dataPl(p.zespol.data)}`} />, <Lk key="b" href={`/projekty/${p.id}`}>{p.nazwa}</Lk>, <Badge key="d" k="a" i="clock">Czeka</Badge>, <SBtn key="c" href={`/zatwierdzanie/${p.id}`}>Sprawdź</SBtn>]);
  const akt = widoczne(s).filter((p) => (biuro ? p.pulpit : true) && !['Zakończenie', 'Odrzucenie'].includes(p.etap)).sort((a, b) => ['Przygotowanie', 'Ocena', 'Realizacja'].indexOf(a.etap) - ['Przygotowanie', 'Ocena', 'Realizacja'].indexOf(b.etap) || (b.wynik.punkty ? 1 : 0) - (a.wynik.punkty ? 1 : 0));
  const nab = s.nabory.filter((n) => n.termin && statusNaboru(n, s.dzis) === 'Otwarty').sort((a, b) => a.termin.localeCompare(b.termin)).slice(0, 3);
  return <Ekran t="Pulpit" sub={dataDluga(s.dzis)} acts={biuro && <><Btn i="sync" onClick={() => akcja('pobierzNabory')}>Pobierz nabory</Btn><Btn k="p" i="plus" onClick={() => setOkno(<NowyProjekt close={zam} />)}>Nowy projekt</Btn></>}>
    <Cols wb={300} a={<><TPanel head={<H2 r={<Sm>{ile(lista.length, 'sprawa', 'sprawy', 'spraw')}</Sm>}>Wymaga działania</H2>}>{lista.length ? <Table label="Wymaga działania" minw={620} cols={[['Sprawa', 47], ['Projekt', 17], ['Termin', 17], ['', 19]]} rows={lista} /> : <Pusto t="Wszystko zrobione">Nowe sprawy pojawią się tutaj same.</Pusto>}</TPanel>
      <TPanel head={<H2 r={<Lk href="/projekty" s={13}>Otwórz tablicę</Lk>}>Aktywne projekty</H2>}><Table label="Aktywne projekty" minw={700} cols={[['Projekt', 26], ['Etap projektu', 22], ['Status naboru', 17], ['Wynik oceny', 18], ['Termin', 17]]} rows={akt.map((p) => [<Two key="a" a={<Lk2 href={`/projekty/${p.id}`}>{p.nazwa}</Lk2>} b={`kier. ${osobaZ(s, p.kierownikId)?.nazwa || 'do ustalenia'}`} />, <Etap key="b" s={p.etap} />, <Nabor key="c" s={statusNaboru(s.nabory.find((n) => n.id === p.naborId), s.dzis)} />, <Wynik key="d" p={p} krotko />, termin(s, p)])} /></TPanel></>}
      b={<Panel g={10}><H2>Terminy naborów</H2><div>{nab.map((n) => { const p = widoczne(s).find((x) => x.naborId === n.id); const [, m, d] = n.termin.split('-'); return <div key={n.id} style={css(`display: flex; gap: 14px; padding: 12px 0; border-top: 1px solid ${L}`)}><div style={css(`width: 44px; height: 46px; flex: none; border: 1px solid ${L}; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.15`)}><span style={css('font-size: 16px; font-weight: 600')}>{Number(d)}</span><span style={css(`font-size: 12px; color: ${M}`)}>{MIES[m - 1]}</span></div><div style={css('display: flex; flex-direction: column; gap: 1px; font-size: 13px')}><Lk2 href={`/nabory/${n.id}`} w={500}>{n.krotki}</Lk2><Sm>{p?.nazwa || 'Bez projektu'}</Sm><Sm>{zaDni(s.dzis, n.termin)}</Sm></div></div>; })}{!nab.length && <Sm>Nie ma otwartych naborów.</Sm>}</div></Panel>} />{okno}
  </Ekran>;
}
