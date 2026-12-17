'use client';
import { useState } from 'react';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { NowyProjekt } from '@/components/okna.js';
import { Ciemny } from '@/components/wspolne.js';
import { statusNaboru, widoczne } from '@/lib/logika.js';
import { dataPl, zaDni, tokeny, slowoPasuje } from '@/lib/tekst.js';
import { css, Table, Two, Nabor, Lk, Btn, Tabs, Search, Sm, Pusto } from '@/components/ui.js';

const FILTRY = { Wszystkie: null, Otwarte: 'Otwarty', Zapowiedziane: 'Zapowiedziany', Zamknięte: 'Zamknięty' }; const KOL = ['Otwarty', 'Zapowiedziany', 'Zamknięty'];
export default function Nabory() {
  const { s, akcja } = useApp(); const [f, setF] = useState('Wszystkie'); const [q, setQ] = useState(''); const [okno, setOkno] = useState(null); const rola = s.ja.rola;
  const st = (n) => statusNaboru(n, s.dzis); const t = tokeny(q);
  const lista = s.nabory.filter((n) => (!FILTRY[f] || st(n) === FILTRY[f]) && t.every((k) => tokeny([n.tytul, n.kod, n.zrodlo, ...n.slowa].join(' ')).some((x) => slowoPasuje(k, x) || x.toLowerCase().startsWith(k.toLowerCase())))).sort((a, b) => KOL.indexOf(st(a)) - KOL.indexOf(st(b)) || (b.termin || '').localeCompare(a.termin || ''));
  const rows = lista.map((n) => { const p = widoczne(s).find((x) => x.naborId === n.id && (rola !== 'naukowiec' || x.autorId === s.ja.osobaId)); const x = st(n);
    return [<Two key="a" a={<Ciemny href={`/nabory/${n.id}`} w={600} s={15}>{n.tytul}</Ciemny>} b={n.zrodlo} />, <Nabor key="b" s={x} />, <Two key="c" a={dataPl(n.termin) || 'Nieznany'} b={x === 'Zapowiedziany' ? `rusza ${dataPl(n.start)}` : n.termin ? zaDni(s.dzis, n.termin) : 'termin nieznany'} />,
      p ? <Lk key="d" href={rola === 'naukowiec' ? `/zespoly/${p.id}` : `/projekty/${p.id}`}>{p.nazwa}</Lk> : x === 'Zamknięty' || rola === 'koordynator' ? <Sm key="d">Bez projektu</Sm> : <Btn key="d" k="p" onClick={() => setOkno(n.id)}>{rola === 'naukowiec' ? 'Zaproponuj zespół' : 'Przygotuj projekt'}</Btn>]; });
  return <Ekran t="Nabory" sub={rola === 'naukowiec' ? 'Wybierz nabór i zaproponuj do niego zespół' : 'Wybierz nabór i przygotuj do niego projekt'} acts={rola === 'biuro' && <Btn i="sync" onClick={() => akcja('pobierzNabory')}>Pobierz nowe</Btn>} tabs={<Tabs on={f} set={setF} items={Object.keys(FILTRY).map((k) => [k, s.nabory.filter((n) => !FILTRY[k] || st(n) === FILTRY[k]).length])} />}>
    <div style={css('padding: 20px 28px 8px')}><Search ph="Szukaj naboru" v={q} set={setQ} w="420px" /></div>
    {rows.length ? <Table label="Lista naborów" minw={720} cols={[['Nabór', 48], ['Status', 16], ['Termin', 16], ['Projekt', 20]]} rows={rows} klucze={lista.map((n) => n.id)} /> : <Pusto t="Nie ma takich naborów">Zmień słowa albo wybierz inną zakładkę.</Pusto>}{okno && <NowyProjekt naborId={okno} close={() => setOkno(null)} />}
  </Ekran>;
}
