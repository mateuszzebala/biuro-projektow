'use client';
import { useParams } from 'next/navigation';
import { useProjekt, Brak } from '@/components/Projekt.js';
import Dobor from '@/components/Dobor.js';
export default function Strona() { const { id } = useParams(); const p = useProjekt(id); return p ? <Dobor key={id} p={p} /> : <Brak />; }
