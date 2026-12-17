'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useApp } from '@/lib/store.js';
import Projekt, { useProjekt, Brak } from '@/components/Projekt.js';
import { DodajDokument } from '@/components/okna.js';
import { Dokumenty } from '@/components/wiersze.js';
import { Btn, TPanel } from '@/components/ui.js';
export default function Strona() { const { id } = useParams(); const p = useProjekt(id); const { s } = useApp(); const [okno, setOkno] = useState(false); if (!p) return <Brak />;
  return <Projekt p={p} on="Dokumenty" acts={s.ja.rola !== 'koordynator' && <>{s.ja.rola === 'biuro' && <Btn i="search" href="/dokumenty">Znajdź w innych projektach</Btn>}<Btn k="p" i="plus" onClick={() => setOkno(true)}>Dodaj dokument</Btn></>}><TPanel><Dokumenty p={p} akcje /></TPanel>{okno && <DodajDokument projektId={id} close={() => setOkno(false)} />}</Projekt>; }
