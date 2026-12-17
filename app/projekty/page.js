'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store.js';
import { Ekran } from '@/components/Rama.js';
import { NowyProjekt, ZmienEtap } from '@/components/okna.js';
import { Wynik, Ciemny } from '@/components/wspolne.js';
import { ETAPY, widoczne, statusNaboru, zgody, blokadaEtapu, nastepneEtapy } from '@/lib/logika.js';
import { dataPl, ile } from '@/lib/tekst.js';
import { css, Pie, Nabor, Badge, Btn, Sm, L, M, G } from '@/components/ui.js';

function stopka(s, p) {
  const n = s.nabory.find((x) => x.id === p.naborId); const st = statusNaboru(n, s.dzis);
  if (p.etap === 'Przygotowanie') return st === 'Zapowiedziany' ? `od ${dataPl(n.start)}` : n?.termin ? `do ${dataPl(n.termin)}` : 'termin nieznany';
  if (p.etap === 'Ocena') return p.wynik.dalej ? `II etap: ${p.wynik.dalej}` : `złożony ${dataPl(p.zlozono)}`;
  return p.etap === 'Odrzucenie' ? ile(s.dokumenty.filter((d) => d.projektId === p.id).length, 'dokument', 'dokumenty', 'dokumentów') : p.lata;
}
export default function Projekty() {
  const { s, akcja, setInfo } = useApp(); const r = useRouter(); const [okno, setOkno] = useState(null); const [nad, setNad] = useState(null); const [ciag, setCiag] = useState(null); const biuro = s.ja.rola === 'biuro'; const lista = widoczne(s);
  const upusc = (e, cel) => { e.preventDefault(); setNad(null); const p = lista.find((x) => x.id === ciag); setCiag(null); if (!p || p.etap === cel) return; const b = blokadaEtapu(s, p, cel); if (p.etap === 'Ocena' && nastepneEtapy(p).includes(cel) && b) setOkno(<ZmienEtap p={p} cel={cel} close={() => setOkno(null)} />); else if (b) setInfo({ ok: false, t: b }); else akcja('zmienEtap', { projektId: p.id, cel }); };
  return <Ekran t="Projekty" sub="Kolumny pokazują etap projektu" acts={biuro && <Btn k="p" i="plus" onClick={() => setOkno(<NowyProjekt close={() => setOkno(null)} />)}>Nowy projekt</Btn>}><div style={css('padding: 16px 28px 28px; display: flex; flex-direction: column; gap: 16px')}><div style={css('display: flex; flex-wrap: wrap; gap: 12px; align-items: stretch')}>
    {ETAPY.map((e) => { const k = lista.filter((p) => p.etap === e); return <section key={e} aria-label={e} onDragOver={(x) => { if (ciag) { x.preventDefault(); if (nad !== e) setNad(e); } }} onDrop={(x) => upusc(x, e)} style={css(`flex: 1 1 190px; min-width: 0; background: #F5F7F6; border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box; ${nad === e ? `box-shadow: inset 0 0 0 2px ${G}` : ''}`)}><div style={css('display: flex; align-items: center; gap: 8px; padding: 2px 4px; font-size: 13px')}><Pie e={e} /><h2 style={css('margin: 0; font-size: 13px; font-weight: 600')}>{e}</h2><span style={css(`margin-left: auto; color: ${M}`)}>{k.length}</span></div>
      {k.map((p) => <article key={p.id} className="karta" draggable={biuro} onDragStart={(x) => { x.dataTransfer.setData('text/plain', p.id); setCiag(p.id); }} onDragEnd={() => { setCiag(null); setNad(null); }} onClick={(x) => { if (!x.target.closest('a')) r.push(`/projekty/${p.id}`); }} style={css(`cursor: pointer; background: #FFFFFF; border: 1px solid ${L}; border-radius: 9px; box-shadow: 0 1px 2px rgba(20,50,35,.07); padding: 13px; display: flex; flex-direction: column; gap: 10px; font-size: 13px; opacity: ${ciag === p.id ? 0.5 : 1}`)}><h3 style={css('margin: 0; font-size: 15px; font-weight: 600')}><Ciemny href={`/projekty/${p.id}`}>{p.nazwa}</Ciemny></h3>
        <dl style={css('margin: 0; display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 6px 8px; align-items: center; font-size: 12px')}><dt style={css(`color: ${M}`)}>Nabór</dt><dd style={css('margin: 0')}><Nabor s={statusNaboru(s.nabory.find((n) => n.id === p.naborId), s.dzis)} /></dd><dt style={css(`color: ${M}`)}>Ocena</dt><dd style={css('margin: 0')}><Wynik p={p} krotko /></dd></dl>
        {p.etap === 'Przygotowanie' && <div style={css('display: flex')}>{p.zespol.stan === 'Czeka na decyzję' ? <Badge k="a" i="clock">U koordynatorki</Badge> : p.zespol.stan === 'Zatwierdzony' ? <Badge k="g" i="ok">Zespół zatwierdzony</Badge> : p.zespol.stan === 'Zwrócony do poprawy' ? <Badge k="r" i="edit">Do poprawy</Badge> : p.zespol.stan === 'Odrzucony' ? <Badge k="r" i="no">Zespół odrzucony</Badge> : <Badge i="users">Zgody: {zgody(s, p)} z {p.role.length}</Badge>}</div>}
        {p.etap === 'Odrzucenie' && <div style={css('display: flex')}><Sm>Próg punktowy: 10</Sm></div>}
        <div style={css(`display: flex; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid ${L}; padding-top: 10px`)}><span style={css(`font-size: 12px; color: ${M}`)}>{stopka(s, p)}</span></div></article>)}</section>; })}</div></div>{okno}</Ekran>;
}
