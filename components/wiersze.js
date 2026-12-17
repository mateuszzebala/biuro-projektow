'use client';
import { useState } from 'react';
import { useApp } from '@/lib/store.js';
import { aktywne, osobaZ, szkicRoli, czym, projektZ } from '@/lib/logika.js';
import { dataPl } from '@/lib/tekst.js';
import { css, Person, Odp, Two, Sm, Lk, Ftype, Table, Modal, Par, Row, Tag, Dl, SBtn, M, L } from './ui.js';

export function Doswiadczenie({ o }) { const u = o.udzialy.find((x) => x.dowod) || o.udzialy[0]; return u ? <Two a={u.projekt} b={u.dowod ? `potwierdzone ${czym(u.dowod)}` : 'bez potwierdzenia'} /> : <Sm>Brak danych w źródłach</Sm>; }
// Wiersze tabeli „Zespół”: po jednym na każdą rolę, także gdy jest jeszcze wolna.
export function wierszeZespolu(s, p, { podpis, autor } = {}) {
  return p.role.map((r) => { const z = aktywne(s, p.id, r.id) || szkicRoli(s, p.id, r.id); const o = z && osobaZ(s, z.osobaId); if (!o) return [<Two key="a" a={<span style={css(`color: ${M}`)}>Wolna rola</span>} b="nikt nie jest zaproszony" />, r.nazwa, <Sm key="b">Brak</Sm>, '']; return [<Person key="a" n={o.nazwa} b={podpis ? podpis(o) : o.tytul} href={s.ja.osobaId === o.id ? undefined : `/naukowcy/${o.id}`} />, r.nazwa, <Odp key="b" s={z.status} t={z.status === 'Szkic' ? 'Szkic zaproszenia' : autor && o.id === p.autorId ? (o.plec === 'k' ? 'Autorka' : 'Autor') : undefined} />, <Doswiadczenie key="c" o={o} />]; });
}
export function Podglad({ d, close }) { const { s } = useApp(); const p = projektZ(s, d.projektId); const or = s.dokumenty.find((x) => x.id === d.oryginalId); return <Modal t={d.nazwa} close={close}><Dl w={90} rows={[['Projekt', p.nazwa], ['Rodzaj', d.rodzaj], ['Autor', d.autor], ['Data', dataPl(d.data)], ['Plik', `${d.typ}, ${d.objetosc}, ${d.wersja}`], or && ['Oryginał', `${or.nazwa}, projekt „${projektZ(s, or.projektId)?.nazwa}”`]]} />{d.czesci.length > 0 && <Row g={6}>{d.czesci.map((x) => <Tag key={x}>{x}</Tag>)}</Row>}<div style={css(`border-top: 1px solid ${L}; padding-top: 14px`)}><Par s={15}>{d.tresc}</Par></div><Row g={16}>{d.plikId && <a href={`/api/plik/${d.id}`} download style={css('font-weight: 500')}>Pobierz plik</a>}<Lk href={`/projekty/${p.id}`}>Otwórz projekt</Lk></Row></Modal>; }
export function Dokumenty({ p, akcje }) {
  const { s } = useApp(); const [okno, setOkno] = useState(null); const l = s.dokumenty.filter((d) => d.projektId === p.id).sort((a, b) => b.data.localeCompare(a.data));
  if (!l.length) return <div style={css('padding: 8px 28px 24px')}><Sm>Nie ma jeszcze dokumentów.</Sm></div>;
  return <><Table label="Dokumenty" minw={660} cols={[['Nazwa', 40], ['Autor', 20], ['Zmieniono', 17], ['Pochodzenie', 23], ...(akcje ? [['', 12]] : [])]} klucze={l.map((d) => d.id)} rows={l.map((d) => { const or = s.dokumenty.find((x) => x.id === d.oryginalId); return [<div key="a" style={css('display: flex; align-items: center; gap: 11px')}><Ftype t={d.typ} /><Two a={<button type="button" className="poj" onClick={() => setOkno(d)} style={css('border: 0; background: transparent; padding: 0; text-align: left; font-size: 14px; font-weight: 500; line-height: 1.45; color: #17201B')}><span className="op">{d.nazwa}</span></button>} b={d.wersja} /></div>, d.autor, dataPl(d.data), or ? <Two key="b" a={<Lk href={`/projekty/${or.projektId}`}>{projektZ(s, or.projektId)?.nazwa}</Lk>} b="kopia z projektu" /> : <Sm key="b">Nowy dokument</Sm>, ...(akcje ? [<SBtn key="c" onClick={() => setOkno(d)}>Podgląd</SBtn>] : [])]; })} />{okno && <Podglad d={okno} close={() => setOkno(null)} />}</>;
}
