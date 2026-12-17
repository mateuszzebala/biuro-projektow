'use client';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { Brak } from '@/components/Projekt.js';
import { Ciemny } from '@/components/wspolne.js';
import { doDecyzji, widoczne, sprawdzenia } from '@/lib/logika.js';
import { dataPl, ile } from '@/lib/tekst.js';
import { Table, TPanel, Two, SBtn, Badge, Pusto, H2, Sm } from '@/components/ui.js';
export default function Lista() {
  const { s } = useApp(); if (s.ja.rola !== 'koordynator') return <Brak t="Brak dostępu" />; const l = doDecyzji(s); const po = widoczne(s).filter((p) => ['Zatwierdzony', 'Zwrócony do poprawy', 'Odrzucony'].includes(p.zespol.stan) && p.etap === 'Przygotowanie');
  return <Ekran t="Do zatwierdzenia" sub="Zespoły zgłoszone przez biuro i naukowców">{l.length ? <TPanel><Table label="Zgłoszenia" minw={700} klucze={l.map((p) => p.id)} cols={[['Projekt', 36], ['Zgłoszenie', 24], ['Zespół', 12], ['Uwagi', 14], ['', 14]]} rows={l.map((p) => { const u = sprawdzenia(s, p).filter((x) => x.k === 'warn').length; return [<Two key="a" a={<Ciemny w={600} href={`/zatwierdzanie/${p.id}`}>{p.nazwa}</Ciemny>} b={p.temat} />, <Two key="b" a={p.zespol.zglosil} b={dataPl(p.zespol.data)} />, ile(p.role.length, 'osoba', 'osoby', 'osób'), u ? <Badge key="c" k="a" i="warn">{ile(u, 'uwaga', 'uwagi', 'uwag')}</Badge> : <Badge key="c" k="g" i="ok">Bez uwag</Badge>, <SBtn key="d" href={`/zatwierdzanie/${p.id}`}>Sprawdź</SBtn>]; })} /></TPanel> : <Pusto t="Nie ma zgłoszeń">Nowe zespoły pojawią się tutaj po zgłoszeniu.</Pusto>}{po.length > 0 && <TPanel head={<H2>Ostatnie decyzje</H2>}><Table label="Ostatnie decyzje" minw={600} klucze={po.map((p) => p.id)} cols={[['Projekt', 36], ['Decyzja', 24], ['Komentarz', 40]]} rows={po.map((p) => [<Ciemny key="a" href={`/projekty/${p.id}`}>{p.nazwa}</Ciemny>, <Badge key="b" k={p.zespol.stan === 'Zatwierdzony' ? 'g' : 'a'}>{p.zespol.stan}</Badge>, p.zespol.komentarz || <Sm key="c">Bez komentarza</Sm>])} /></TPanel>}</Ekran>;
}
