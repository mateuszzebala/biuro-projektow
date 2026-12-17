'use client';
import { useParams } from 'next/navigation';
import { useProjekt, Brak } from '@/components/Projekt.js';
import Zaproszenia from '@/components/Zaproszenia.js';
export default function Strona() { const { id } = useParams(); const p = useProjekt(id); return p ? <Zaproszenia key={id} p={p} /> : <Brak />; }
