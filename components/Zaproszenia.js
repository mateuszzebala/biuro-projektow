'use client';
import { useState } from 'react';
import { useApp } from '@/lib/store.js';
import { osobaZ, statusZaproszenia, zgody, mozeProwadzic, aktywne, zajete, dopasuj } from '@/lib/logika.js';
import { dataPl, dzienMies } from '@/lib/tekst.js';
import Projekt from './Projekt.js';
import { useKopiuj } from './Rama.js';
import { Odpisz } from './okna.js';
import { css, Cols, TPanel, Panel, H2, Table, Person, Odp, Two, Sm, SBtn, Btn, Menu, Field, Area, Select, Row, Ic, Modal, Note, L, M } from './ui.js';

const skroc = (t) => (t.length > 44 ? `${t.slice(0, 42)}…` : t);
export function kiedy(z, st) { if (st === 'Szkic') return <Sm>Czeka na wysłanie</Sm>; if (st === 'Brak odpowiedzi') return <Two a={`Ważny do ${dzienMies(z.wazneDo)}`} b={z.przypomniano ? `przypomniano ${dzienMies(z.przypomniano)}` : z.otwarto ? `otwarty ${z.otwarto} ${z.otwarto === 1 ? 'raz' : 'razy'}` : 'jeszcze nieotwarty'} />; if (z.odpowiedz && st !== 'Link wygasł' && st !== 'Wycofane') return <Two a={dataPl(z.odpowiedz.data)} b={skroc(st === 'Zgoda' ? z.odpowiedz.sposob : z.odpowiedz.tekst || z.odpowiedz.sposob)} />; return <Two a={dataPl(z.wazneDo)} b={st === 'Wycofane' ? 'wycofane przez biuro' : 'bez odpowiedzi'} />; }
export function useDzialanie() {
  const { s, akcja } = useApp(); const kopiuj = useKopiuj(); const [okno, setOkno] = useState(null);
  const przycisk = (z, p, edytuj) => { const st = statusZaproszenia(z, s.dzis); if (!mozeProwadzic(s, p)) return ''; if (z.osobaId === p.autorId) return ''; if (st === 'Szkic') return <SBtn onClick={edytuj} href={edytuj ? undefined : `/projekty/${p.id}/zaproszenia`}>Edytuj</SBtn>; if (st === 'Pytanie') return <SBtn onClick={() => setOkno(<Odpisz z={z} close={() => setOkno(null)} />)}>Odpowiedz</SBtn>; if (st === 'Brak odpowiedzi' && z.przypomniano !== s.dzis) return <SBtn onClick={() => akcja('przypomnij', { id: z.id })}>Przypomnij</SBtn>;
    const i = [z.token && st !== 'Wycofane' && st !== 'Link wygasł' && ['Skopiuj link', () => kopiuj(z.token)], (st === 'Zgoda' || st === 'Brak odpowiedzi') && p.etap === 'Przygotowanie' && ['Wycofaj zaproszenie', () => akcja('wycofaj', { id: z.id })], ['Otwórz profil', `/naukowcy/${z.osobaId}`]].filter(Boolean); return <Menu items={i} />; };
  return [przycisk, okno];
}
function Nowe({ p, close }) {
  const { s, akcja } = useApp(); const wolne = p.role.filter((r) => !aktywne(s, p.id, r.id)); const [rid, setRid] = useState(wolne[0]?.id); const rola = p.role.find((r) => r.id === rid); const poza = new Set(zajete(s, p)); const os = rola ? dopasuj(s, rola.slowa).filter((w) => !poza.has(w.osoba.id)) : []; const [oid, setOid] = useState(''); const o = os.some((w) => w.osoba.id === oid) ? oid : os[0]?.osoba.id;
  if (!rola) return <Modal t="Nowe zaproszenie" close={close}><p style={css('margin: 0')}>Każda rola ma już aktywne zaproszenie. Nową rolę dodasz w zakładce „Dobór zespołu”, przyciskiem „Zmień słowa kluczowe”.</p></Modal>;
  return <Modal t="Nowe zaproszenie" close={close} stopka={<><Btn onClick={close}>Anuluj</Btn><Btn k="p" onClick={async () => { if ((await akcja('zapiszSzkic', { projektId: p.id, rolaId: rid, osobaId: o, cicho: true })).ok) close(); }}>Przygotuj szkic</Btn></>}><Select l="Rola" v={rid} set={setRid} o={wolne.map((r) => [r.id, r.nazwa])} /><Select l="Osoba" v={o} set={setOid} o={os.map((w) => [w.osoba.id, `${w.osoba.nazwa} (${w.zgodne.length} z ${rola.slowa.length} słów)`])} /></Modal>;
}
function Szkic({ z, p }) {
  const { s, akcja } = useApp(); const o = osobaZ(s, z.osobaId); const r = p.role.find((x) => x.id === z.rolaId); const [e, setE] = useState(z.zaangazowanie); const [d, setD] = useState(String(z.dni)); const [m, setM] = useState(z.wiadomosc); const [trwa, setTrwa] = useState(false); const dane = { projektId: p.id, rolaId: r.id, osobaId: o.id, zaangazowanie: e, wiadomosc: m, dni: d };
  return <Panel><H2 r={<Odp s="Szkic" />}>Nowe zaproszenie</H2><div style={css(`display: flex; padding: 10px 12px; border: 1px solid ${L}; border-radius: 6px; font-size: 13px; font-weight: 500`)}><Person n={o.nazwa} b={o.wydzial} /></div><Field l="Rola" v={r.nazwa} /><div style={css('display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px')}><Field l="Zaangażowanie" v={e} set={setE} maxLength={60} /><Select l="Link ważny przez" v={d} set={setD} o={[['14', '14 dni'], ['7', '7 dni'], ['21', '21 dni']]} /></div><Area l="Wiadomość" v={m} set={setM} r={12} maxLength={4000} /><Row g={6}><Ic k="lock" c={M} s={14} /><Sm>Odpowiedź przez osobisty link, bez konta</Sm></Row><Row><Btn k="p" disabled={trwa} onClick={async () => { setTrwa(true); await akcja('zapros', dane); setTrwa(false); }}>Wyślij zaproszenie</Btn><Btn onClick={() => akcja('zapiszSzkic', dane)}>Zapisz szkic</Btn></Row></Panel>;
}
export default function Zaproszenia({ p }) {
  const { s } = useApp(); const [okno, setOkno] = useState(false); const [wyb, setWyb] = useState(null); const [przycisk, okno2] = useDzialanie(); const moze = mozeProwadzic(s, p) && p.etap === 'Przygotowanie';
  const lista = s.zaproszenia.filter((z) => z.projektId === p.id && (moze || z.status !== 'Szkic')); const szkice = lista.filter((z) => z.status === 'Szkic'); const ten = szkice.find((z) => z.id === wyb) || szkice.at(-1);
  const rows = lista.map((z) => { const st = statusZaproszenia(z, s.dzis); const o = osobaZ(s, z.osobaId); return [<Person key="a" n={o.nazwa} b={p.role.find((r) => r.id === z.rolaId)?.nazwa} href={`/naukowcy/${o.id}`} />, <Odp key="b" s={st} />, kiedy(z, st), przycisk(z, p, () => setWyb(z.id))]; });
  return <Projekt p={p} on="Zaproszenia" acts={moze && <Btn i="plus" onClick={() => setOkno(true)}>Nowe zaproszenie</Btn>}><Cols wb={360} a={<TPanel head={<H2>Zgody: {zgody(s, p)} z {p.role.length} {p.role.length === 1 ? 'roli' : 'ról'}</H2>} foot="Brak odpowiedzi nie jest zgodą.">{rows.length ? <Table label="Zaproszenia" minw={600} hl={ten ? lista.indexOf(ten) : undefined} cols={[['Osoba i rola', 43], ['Odpowiedź', 22], ['Kiedy', 19], ['', 16]]} rows={rows} klucze={lista.map((z) => z.id)} /> : <div style={css('padding: 8px 28px 24px')}><Sm>Nie ma jeszcze zaproszeń.</Sm></div>}</TPanel>} b={ten ? <Szkic key={`${ten.id}-${ten.osobaId}`} z={ten} p={p} /> : <Panel><H2>Nowe zaproszenie</H2><Note>{!moze ? 'Skład zespołu nie jest teraz zmieniany.' : 'Wybierz osobę w zakładce „Dobór zespołu” albo użyj przycisku „Nowe zaproszenie”.'}</Note>{moze && <div><Btn k="p" href={`/projekty/${p.id}/dobor`}>Przejdź do doboru</Btn></div>}</Panel>} />{okno && <Nowe p={p} close={() => setOkno(false)} />}{okno2}</Projekt>;
}
