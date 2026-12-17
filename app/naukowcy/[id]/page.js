'use client';
import { useParams } from 'next/navigation';
import { useApp } from '@/lib/store.js';
import { osobaZ } from '@/lib/logika.js';
import ProfilOsoby from '@/components/ProfilOsoby.js';
import { Brak } from '@/components/Projekt.js';
export default function Strona() { const { id } = useParams(); const { s } = useApp(); const o = osobaZ(s, id); return o ? <ProfilOsoby key={id} o={o} podglad={s.ja.osobaId === id} /> : <Brak t="Nie znaleziono osoby" />; }
