'use client';
import { useState } from 'react';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { tokeny, slowoPasuje, ile } from '@/lib/tekst.js';
import { css, Table, Person, Row, Tag, Sm, Search, Pusto, Two } from '@/components/ui.js';
export default function Naukowcy() {
  const { s } = useApp(); const [q, setQ] = useState(''); const t = tokeny(q);
  const l = s.osoby.filter((o) => t.every((k) => tokeny([o.nazwa, o.wydzial, ...o.kompetencje, ...o.publikacje.flatMap((p) => p.slowa)].join(' ')).some((x) => slowoPasuje(k, x) || x.toLowerCase().startsWith(k.toLowerCase())))).sort((a, b) => a.nazwa.split(' ')[1].localeCompare(b.nazwa.split(' ')[1], 'pl'));
  return <Ekran t="Naukowcy" sub="Profile na podstawie BaDAP, ORCID i danych od naukowców"><div style={css('padding: 20px 28px 8px')}><Search ph="Nazwisko, wydział lub słowo kluczowe" v={q} set={setQ} w="420px" /></div>{l.length ? <Table label="Naukowcy" minw={760} klucze={l.map((o) => o.id)} cols={[['Osoba', 32], ['Słowa kluczowe', 38], ['Dorobek', 16], ['Dostępność', 14]]} rows={l.map((o) => { const w = [...new Set([...o.publikacje.filter((p) => p.aktywna), ...o.udzialy].flatMap((p) => p.slowa))].slice(0, 3); return [<Person key="a" s={36} n={o.nazwa} b={`${o.tytul}, ${o.krotko}`} href={`/naukowcy/${o.id}`} />, w.length ? <Row key="b" g={6}>{w.map((x) => <Tag key={x}>{x}</Tag>)}</Row> : <Sm key="b">Brak danych w źródłach</Sm>, <Two key="c" a={ile(o.publikacje.length, 'publikacja', 'publikacje', 'publikacji')} b={o.udzialy.length ? ile(o.udzialy.length, 'projekt', 'projekty', 'projektów') : 'brak danych o projektach'} />, o.dostepnosc || <Sm key="d">Nie podano</Sm>]; })} /> : <Pusto t="Nikogo nie znaleziono">Spróbuj wpisać inne słowo.</Pusto>}</Ekran>;
}
