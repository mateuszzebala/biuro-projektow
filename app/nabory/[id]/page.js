'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { Brak } from '@/components/Projekt.js';
import { NowyProjekt } from '@/components/okna.js';
import { statusNaboru, widoczne } from '@/lib/logika.js';
import { dataPl, zaDni } from '@/lib/tekst.js';
import { css, Cols, Panel, H2, Dl, Row, Tag, Nabor, Btn, Sm, Lk } from '@/components/ui.js';

export default function SzczegolyNaboru() { // WF-09
  const { id } = useParams(); const { s } = useApp(); const [okno, setOkno] = useState(false); const n = s.nabory.find((x) => x.id === id); if (!n) return <Brak t="Nie znaleziono naboru" />;
  const st = statusNaboru(n, s.dzis); const pr = widoczne(s).filter((p) => p.naborId === id); const nauk = s.ja.rola === 'naukowiec';
  return <Ekran back={['Nabory', '/nabory']} t={n.tytul} sub={`${n.zrodlo}, ${n.kod}`} acts={st !== 'Zamknięty' && s.ja.rola !== 'koordynator' && <Btn k="p" onClick={() => setOkno(true)}>{nauk ? 'Zaproponuj zespół' : 'Przygotuj projekt'}</Btn>}>
    <Cols a={<><Panel><H2>Wymagania</H2><ul style={css('margin: 0; padding-left: 20px; font-size: 14px; display: flex; flex-direction: column; gap: 6px')}>{n.wymagania.map((x) => <li key={x}>{x}</li>)}</ul></Panel><Panel><H2>Słowa kluczowe</H2><Row g={6}>{n.slowa.map((x) => <Tag key={x}>{x}</Tag>)}</Row></Panel><Panel><H2>Projekty do tego naboru</H2>{pr.length ? pr.map((p) => <Lk key={p.id} href={nauk && p.autorId === s.ja.osobaId ? `/zespoly/${p.id}` : `/projekty/${p.id}`}>{p.nazwa}</Lk>) : <Sm>Nie ma jeszcze projektu.</Sm>}</Panel></>}
      b={<Panel><H2>Szczegóły</H2><Dl w={90} rows={[['Status', <Nabor key="s" s={st} />], ['Start', dataPl(n.start)], ['Termin', n.termin ? `${dataPl(n.termin)}, ${zaDni(s.dzis, n.termin)}` : 'Nieznany'], ['Budżet', n.budzet], ['Źródło', n.zrodlo], ['Numer', n.kod]]} /></Panel>} />{okno && <NowyProjekt naborId={id} close={() => setOkno(false)} />}</Ekran>;
}
