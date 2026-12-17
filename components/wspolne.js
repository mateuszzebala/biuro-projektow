'use client';
import Link from 'next/link';
import { Badge, css, K } from './ui.js';

export function Wynik({ p, krotko }) { const w = p.wynik; if (w.stan === 'Nie oceniano') return <Badge>Nie oceniano</Badge>; if (w.stan === 'Czeka na wynik') return <Badge k="a">Czeka na wynik</Badge>; if (w.stan === 'I etap pozytywny') return <Badge k="g">I etap: {w.punkty} pkt</Badge>; return <Badge k={w.stan === 'Pozytywny' ? 'g' : 'r'}>{krotko ? '' : 'Wniosek: '}{w.punkty} z 15 pkt</Badge>; }
// Link w kolorze zwykłego tekstu.
export const Ciemny = ({ href, w, s, children }) => <Link href={href} style={css(`color: ${K}${w ? `; font-weight: ${w}` : ''}${s ? `; font-size: ${s}px` : ''}`)}>{children}</Link>;
