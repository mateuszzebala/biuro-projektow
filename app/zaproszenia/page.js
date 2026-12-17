'use client';
import { useState } from 'react';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { kiedy, useDzialanie } from '@/components/Zaproszenia.js';
import { KartaZaproszenia } from '@/components/Odpowiedz.js';
import { osobaZ, projektZ, statusZaproszenia, szczegolyZaproszenia, widoczne } from '@/lib/logika.js';
import { dataPl } from '@/lib/tekst.js';
import { css, Table, TPanel, Tabs, Person, Odp, Two, Lk, Pusto, SBtn, Btn } from '@/components/ui.js';

const FB = { Wszystkie: null, Czekają: ['Brak odpowiedzi', 'Pytanie'], Zgody: ['Zgoda'], Odmowy: ['Odmowa'], Szkice: ['Szkic'] };
function Biuro() {
  const { s } = useApp(); const [f, setF] = useState('Wszystkie'); const [przycisk, okno] = useDzialanie(); const w = new Set(widoczne(s).filter((p) => p.etap === 'Przygotowanie').map((p) => p.id)); const l = s.zaproszenia.filter((z) => w.has(z.projektId) && z.osobaId !== projektZ(s, z.projektId).autorId); const st = (z) => statusZaproszenia(z, s.dzis); const pas = (k) => l.filter((z) => !FB[k] || FB[k].includes(st(z))); const c = pas(f);
  return <Ekran t="Zaproszenia" sub="Wszystkie projekty w przygotowaniu" tabs={<Tabs on={f} set={setF} items={Object.keys(FB).map((k) => [k, pas(k).length])} />}>{c.length ? <TPanel foot="Brak odpowiedzi nie jest zgodą."><Table label="Zaproszenia" minw={720} klucze={c.map((z) => z.id)} cols={[['Osoba i rola', 34], ['Projekt', 20], ['Odpowiedź', 18], ['Kiedy', 16], ['', 12]]} rows={c.map((z) => { const p = projektZ(s, z.projektId); const o = osobaZ(s, z.osobaId); return [<Person key="a" n={o.nazwa} b={p.role.find((r) => r.id === z.rolaId)?.nazwa} href={`/naukowcy/${o.id}`} />, <Lk key="b" href={`/projekty/${p.id}/zaproszenia`}>{p.nazwa}</Lk>, <Odp key="c" s={st(z)} />, kiedy(z, st(z)), przycisk(z, p)]; })} /></TPanel> : <Pusto t="Nic tu nie ma">Wybierz inną zakładkę.</Pusto>}{okno}</Ekran>;
}
function Moje() {
  const { s, akcja } = useApp(); const l = s.zaproszenia.filter((z) => z.osobaId === s.ja.osobaId && projektZ(s, z.projektId)?.autorId !== s.ja.osobaId).sort((a, b) => b.wyslano.localeCompare(a.wyslano)); const [id, setId] = useState(null); const z = l.find((x) => x.id === id);
  if (z) return <Ekran back={['Zaproszenia', '/zaproszenia']} t={projektZ(s, z.projektId).nazwa} sub="Zaproszenie do zespołu" acts={<Btn onClick={() => setId(null)}>Wróć do listy</Btn>}><div style={css('padding: 24px 28px')}><KartaZaproszenia konto w={szczegolyZaproszenia(s, z)} wyslij={async (wybor, tekst) => (await akcja('odpowiedz', { id: z.id, wybor, tekst })).blad} /></div></Ekran>;
  return <Ekran t="Zaproszenia" sub="Zaproszenia do zespołów skierowane do Ciebie">{l.length ? <TPanel foot="Brak odpowiedzi nie oznacza zgody."><Table label="Zaproszenia" minw={680} klucze={l.map((x) => x.id)} cols={[['Projekt', 34], ['Rola', 24], ['Odpowiedź', 18], ['Ważne do', 12], ['', 12]]} rows={l.map((x) => { const p = projektZ(s, x.projektId); const st = statusZaproszenia(x, s.dzis); return [<Two key="a" a={p.nazwa} b={p.temat} />, p.role.find((r) => r.id === x.rolaId)?.nazwa || '', <Odp key="b" s={st} />, dataPl(x.wazneDo), <SBtn key="c" k={st === 'Brak odpowiedzi' ? 'p' : 's'} onClick={() => setId(x.id)}>{st === 'Brak odpowiedzi' ? 'Odpowiedz' : 'Zobacz'}</SBtn>]; })} /></TPanel> : <Pusto t="Nie masz zaproszeń">Nowe zaproszenia pojawią się tutaj.</Pusto>}</Ekran>;
}
export default function Strona() { const { s } = useApp(); return s.ja.rola === 'naukowiec' ? <Moje /> : <Biuro />; }
