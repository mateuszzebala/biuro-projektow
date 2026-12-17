// Reguły aplikacji, bez interfejsu. Numery WF/RB odnoszą się do wymagania.md.
import { ZE_ZRODLA } from './dane.js';
import { norm, slowaZ, dodajDni, frazaPasuje, ile, pl, tokeny, slowoPasuje, mala } from './tekst.js';

export const ETAPY = ['Przygotowanie', 'Ocena', 'Realizacja', 'Zakończenie', 'Odrzucenie'];
export const RODZAJE = ['Część wniosku', 'Budżet', 'Recenzja', 'Raport'];
// s.ja to zalogowana osoba. Dokłada ją serwer na podstawie sesji, nigdy przeglądarka.
export const kto = (s) => s.ja || { rola: 'gosc', nazwa: '' };
export class BladReguly extends Error {}
const blad = (t) => { throw new BladReguly(t); };
const znajdz = (lista, id, co) => lista.find((x) => x.id === id) || blad(`Nie znaleziono: ${co}.`);
export const osobaZ = (s, id) => s.osoby.find((o) => o.id === id);
export const projektZ = (s, id) => s.projekty.find((p) => p.id === id);

// Termin może być nieznany, gdy nabór jest dopiero zapowiedziany.
export const statusNaboru = (n, dzis) => (!n ? 'Zamknięty' : dzis < n.start ? 'Zapowiedziany' : n.termin && dzis > n.termin ? 'Zamknięty' : 'Otwarty');
// RB-1, SW-4: po terminie brak odpowiedzi nigdy nie staje się zgodą.
export const statusZaproszenia = (z, dzis) => (['Brak odpowiedzi', 'Pytanie'].includes(z.status) && dzis > z.wazneDo ? 'Link wygasł' : z.status);
export const linkWazny = (z, dzis) => !['Wycofane', 'Szkic'].includes(z.status) && dzis <= z.wazneDo;
export const aktywne = (s, projektId, rolaId) => s.zaproszenia.find((z) => z.projektId === projektId && z.rolaId === rolaId && ['Brak odpowiedzi', 'Pytanie', 'Zgoda'].includes(statusZaproszenia(z, s.dzis)));
export const szkicRoli = (s, projektId, rolaId) => s.zaproszenia.find((z) => z.projektId === projektId && z.rolaId === rolaId && z.status === 'Szkic');
export const zgody = (s, p) => p.role.filter((r) => aktywne(s, p.id, r.id)?.status === 'Zgoda').length;
export const komplet = (s, p) => p.role.length > 0 && zgody(s, p) === p.role.length;
export const brakDanych = (o) => o.publikacje.length === 0 && o.udzialy.length === 0;
export const maloDanych = (o) => o.publikacje.length <= 1 && !o.dostepnosc;
export const etat = (t) => { const m = String(t).replace(',', '.').match(/\d+(\.\d+)?/); return m ? Number(m[0]) : null; };

// WF-12, WF-13: liczą się tylko słowa z publikacji i wcześniejszych projektów.
export function dopasuj(s, slowa) {
  const ma = (lista, k) => lista.some((w) => frazaPasuje(k, w));
  return s.osoby.map((o) => {
    const dowody = [];
    for (const p of o.publikacje.filter((x) => x.aktywna)) { const w = slowa.filter((k) => ma(p.slowa, k)); if (w.length) dowody.push({ typ: 'Publikacja', tytul: p.tytul, kiedy: String(p.rok), slowa: w, zrodlo: p.zrodla.join(', '), zrodla: p.zrodla, pewne: true }); }
    for (const u of o.udzialy) { const w = slowa.filter((k) => ma(u.slowa, k)); if (w.length) dowody.push({ typ: 'Projekt', tytul: u.projekt, kiedy: u.lata, slowa: w, zrodlo: u.opis, dowod: u.dowod, pewne: Boolean(u.dowod) }); }
    return { osoba: o, zgodne: slowa.filter((k) => dowody.some((d) => d.slowa.includes(k))), dowody };
  }).sort((a, b) => b.zgodne.length - a.zgodne.length || b.dowody.length - a.dowody.length || a.osoba.nazwa.localeCompare(b.osoba.nazwa, 'pl'));
}
const CZYM = { umowa: 'umową', raport: 'raportem', wniosek: 'wnioskiem' };
export const czym = (d) => CZYM[d] || 'dokumentem';
export function zrodlaPublikacji(w) { const z = new Set(w.dowody.filter((d) => d.typ === 'Publikacja').flatMap((d) => d.zrodla)); return ['BaDAP', 'ORCID'].filter((x) => z.has(x)).join(', '); }
export function wyjasnienie(w) {
  const n = w.dowody.filter((d) => d.typ === 'Publikacja').length; const u = w.dowody.find((d) => d.typ === 'Projekt' && d.pewne) || w.dowody.find((d) => d.typ === 'Projekt');
  const a = n ? `${ile(n, 'publikacja', 'publikacje', 'publikacji')} (${zrodlaPublikacji(w)})` : '';
  const b = u ? `udział w projekcie „${u.tytul}”, ${u.pewne ? `potwierdzony ${czym(u.dowod)}` : 'bez potwierdzenia'}` : '';
  const t = a && b ? `${a} i ${b}.` : a ? `${a}.` : b ? `U${b.slice(1)}.` : 'Brak zgodnych słów w źródłach.';
  return maloDanych(w.osoba) ? `${t} Mało danych w profilu, co nie oznacza braku kompetencji.` : t; // RB-2
}
// Osoby możliwe do wyboru: bez tych, które już są w zespole albo odmówiły tej roli.
export const zajete = (s, p) => p.role.map((r) => aktywne(s, p.id, r.id)?.osobaId).filter(Boolean);
export function kandydaci(s, p, r) {
  const poza = new Set([...zajete(s, p), ...s.zaproszenia.filter((z) => z.projektId === p.id && z.rolaId === r.id && z.status === 'Odmowa').map((z) => z.osobaId)]);
  return dopasuj(s, r.slowa).filter((w) => w.zgodne.length && !poza.has(w.osoba.id));
}

// WF-25: zwraca null, gdy zmiana etapu jest dozwolona, albo powód blokady.
export function blokadaEtapu(s, p, cel) {
  const st = statusNaboru(s.nabory.find((x) => x.id === p.naborId), s.dzis); const para = `${p.etap}>${cel}`;
  if (para === 'Przygotowanie>Ocena') {
    if (p.zespol.stan !== 'Zatwierdzony') return 'Koordynator nie zatwierdził jeszcze zespołu.';
    return st === 'Otwarty' ? null : st === 'Zamknięty' ? 'Nabór jest zamknięty, wniosku nie można już złożyć.' : 'Nabór jeszcze się nie rozpoczął.';
  }
  if (para === 'Ocena>Realizacja') return p.wynik.stan === 'Pozytywny' ? null : 'Wynik oceny nie jest pozytywny.';
  if (para === 'Ocena>Odrzucenie') return p.wynik.stan === 'Negatywny' ? null : 'Wynik oceny nie jest negatywny.';
  if (para === 'Realizacja>Zakończenie') return null;
  return `Nie można przejść z etapu „${p.etap}” na „${cel}”.`;
}
export const nastepneEtapy = (p) => ({ Przygotowanie: ['Ocena'], Ocena: ['Realizacja', 'Odrzucenie'], Realizacja: ['Zakończenie'] }[p.etap] || []);

// WN-2: co widzi i co może zmieniać dana rola.
export const mozeProwadzic = (s, p) => kto(s).rola === 'biuro' || (kto(s).rola === 'naukowiec' && p.autorId === kto(s).osobaId);
export const widoczne = (s) => s.projekty.filter((p) => (kto(s).rola === 'naukowiec' ? p.autorId === kto(s).osobaId || p.role.some((r) => { const z = aktywne(s, p.id, r.id); return z?.status === 'Zgoda' && z.osobaId === kto(s).osobaId; }) : p.zgloszony));
export const doDecyzji = (s) => s.projekty.filter((p) => p.zespol.stan === 'Czeka na decyzję');
const tylko = (s, ...role) => role.includes(kto(s).rola) || blad('Ta rola nie ma uprawnień do tego działania.');
const prowadzacy = (s, p) => mozeProwadzic(s, p) || blad('Ta rola nie może zmieniać tego projektu.');
const godzina = () => new Intl.DateTimeFormat('pl', { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Warsaw' }).format(new Date());
const wpis = (s, p, opis, autor = kto(s).nazwa) => p.historia.unshift({ data: s.dzis, godz: godzina(), opis, kto: autor });
const sklad = (p) => p.etap === 'Przygotowanie' || blad('Skład można zmieniać tylko na etapie „Przygotowanie”.');
// RB-7
const cofnijZespol = (s, p, autor) => { if (['Zatwierdzony', 'Czeka na decyzję'].includes(p.zespol.stan)) { p.zespol = { stan: 'W trakcie kompletowania', uzasadnienie: p.zespol.uzasadnienie }; wpis(s, p, 'Zmienił się skład, zespół trzeba zgłosić ponownie', autor); } };
const nowe = (s, pre) => `${pre}${++s.licznik}`;

// Sprawdzenia przed decyzją koordynatora. Pokazują ryzyka, ale niczego nie blokują.
export function sprawdzenia(s, p) {
  const ludzie = p.role.map((r) => ({ r, z: aktywne(s, p.id, r.id) })).map((x) => ({ ...x, o: x.z && osobaZ(s, x.z.osobaId) })); const n = s.nabory.find((x) => x.id === p.naborId); const lista = [];
  const ok = komplet(s, p); lista.push({ k: ok ? 'ok' : 'warn', t: ok ? (p.role.length === 1 ? 'Osoba w zespole wyraziła zgodę' : `${p.role.length < 5 ? `Wszystkie ${ile(p.role.length, 'osoba', 'osoby', 'osób')} wyraziły zgodę` : `Wszystkie osoby (${p.role.length}) wyraziły zgodę`}`) : `Zgody: ${zgody(s, p)} z ${p.role.length}` });
  if (n) { const zna = new Set(dopasuj(s, n.slowa).filter((w) => ludzie.some((x) => x.o?.id === w.osoba.id)).flatMap((w) => w.zgodne)); const brak = n.slowa.filter((k) => !zna.has(k)); lista.push(brak.length ? { k: 'warn', t: `Słowa naboru bez osoby: ${brak.join(', ')}` } : { k: 'ok', t: 'Każde słowo kluczowe naboru ma swoją osobę' }); }
  for (const { r, o } of ludzie) { const w = o && etat(o.dostepnosc); if (w != null && w < r.etat) lista.push({ k: 'warn', t: `${o.nazwa} ma ${o.dostepnosc}, a rola wymaga ${String(r.etat).replace('.', ',')}` }); }
  for (const { o } of ludzie) if (o && !o.udzialy.length) lista.push({ k: 'info', t: `${o.nazwa} nie ma wpisów o projektach. Brak danych nie oznacza braku kompetencji.` });
  return lista;
}

// Sprawy na pulpicie biura wynikają ze stanu projektów.
export function sprawy(s) {
  const l = [];
  for (const p of widoczne(s).filter((x) => x.etap === 'Przygotowanie' && mozeProwadzic(s, x) && !x.autorId)) {
    const wolne = p.role.filter((r) => !aktywne(s, p.id, r.id));
    for (const r of wolne) { const sz = szkicRoli(s, p.id, r.id); if (!sz) continue;
      const odm = s.zaproszenia.filter((z) => z.projektId === p.id && z.rolaId === r.id && z.status === 'Odmowa').at(-1); const oo = odm && osobaZ(s, odm.osobaId);
      l.push({ typ: 'szkic', p, z: sz, t: `Wyślij zaproszenie na rolę „${mala(r.nazwa)}”`, o: `${oo ? `${oo.nazwa} ${pl(oo, 'odmówiła', 'odmówił')}, szkic` : 'Szkic'} dla ${osobaZ(s, sz.osobaId).dopelniacz} czeka`, pilne: 'dzis' }); }
    const bez = wolne.filter((r) => !szkicRoli(s, p.id, r.id));
    if (bez.length) l.push({ typ: 'dobor', p, t: bez.length === 1 ? `Znajdź osobę na rolę „${mala(bez[0].nazwa)}”` : `Znajdź osoby na ${ile(bez.length, 'rolę', 'role', 'ról')}`, o: 'Nikt nie ma teraz aktywnego zaproszenia' });
    for (const r of p.role) { const z = aktywne(s, p.id, r.id); if (!z) continue; const o = osobaZ(s, z.osobaId);
      if (z.status === 'Pytanie') l.push({ typ: 'pytanie', p, z, t: `Odpowiedz na pytanie ${o.dopelniacz}`, o: `„${z.odpowiedz.tekst}”`, pilne: 'dzis' });
      if (z.status === 'Brak odpowiedzi' && z.wyslano < s.dzis && z.przypomniano !== s.dzis) l.push({ typ: 'przypomnij', p, z, t: `Przypomnij ${o.celownik} o zaproszeniu`, o: 'czas', do: z.wazneDo }); }
    if (komplet(s, p) && ['W trakcie kompletowania', 'Zwrócony do poprawy'].includes(p.zespol.stan)) l.push({ typ: 'zglos', p, t: 'Przekaż zespół do zatwierdzenia', o: p.zespol.komentarz ? `Uwaga koordynatorki: ${p.zespol.komentarz}` : 'Wszystkie osoby wyraziły zgodę', pilne: 'dzis' });
    if (p.zespol.stan === 'Zatwierdzony' && !blokadaEtapu(s, p, 'Ocena')) l.push({ typ: 'etap', p, t: 'Złóż wniosek i zmień etap', o: 'Zespół jest zatwierdzony, a nabór otwarty' });
  }
  for (const o of s.osoby) o.udzialy.forEach((u, i) => { if (!u.dowod) l.push({ typ: 'udzial', o2: o, i, nazwa: u.projekt, p: s.projekty.find((x) => x.nazwa === u.projekt), t: `Potwierdź udział ${o.dopelniacz} w projekcie`, o: `${u.opis} nie ma dokumentu` }); });
  for (const p of s.projekty) if (p.wynik.stan === 'I etap pozytywny' && !s.dokumenty.some((d) => d.projektId === p.id && d.rodzaj === 'Recenzja')) l.push({ typ: 'wynik', p, t: 'Dodaj dokument z wynikiem I etapu oceny', o: `${p.wynik.punkty} z 15 pkt, wynik pozytywny` });
  return l;
}

// WF-27: wystarczy jedno pasujące słowo, a najlepiej pasujące dokumenty są pierwsze.
export function szukajDokumentow(s, fraza, { rodzaje = [], wyniki = [], etapy = [] } = {}) {
  const q = tokeny(fraza); const widz = new Set(widoczne(s).map((p) => p.id));
  const wynikP = (p) => (['Pozytywny', 'I etap pozytywny'].includes(p.wynik.stan) ? 'Pozytywny' : p.wynik.stan);
  return s.dokumenty.map((d, i) => {
    const p = projektZ(s, d.projektId); const w = (t) => q.filter((k) => tokeny(t).some((x) => slowoPasuje(k, x)));
    const tytul = w(d.nazwa); const razem = new Set([...tytul, ...w(d.tresc), ...w(p.nazwa)]);
    return { d, p, i, razem: razem.size, tytul: tytul.length };
  }).filter(({ d, p, razem }) => widz.has(p.id) && (!q.length || razem) && (!rodzaje.length || rodzaje.includes(d.rodzaj)) && (!wyniki.length || wyniki.includes(wynikP(p))) && (!etapy.length || etapy.includes(p.etap)))
    .sort((a, b) => b.razem - a.razem || b.tytul - a.tytul || a.i - b.i);
}

export function domyslnaWiadomosc(s, p, r, o) {
  const pp = pl(o, 'Pani', 'Pan'); const w = dopasuj(s, r.slowa).find((x) => x.osoba.id === o.id); const n = w.dowody.filter((d) => d.typ === 'Publikacja').length;
  return `Dzień dobry ${pl(o, 'Pani Doktor', 'Panie Doktorze')},\n\nprzygotowujemy wniosek „${p.temat}”. Szukamy osoby do roli: ${mala(r.nazwa)}.${n ? ` ${n === 1 ? `${pl(o, 'Pani', 'Pana')} publikacja pasuje` : `${pl(o, 'Pani', 'Pana')} publikacje pasują`} do tego tematu.` : ''}\n\nCzy chce ${pp} dołączyć do zespołu?\n\n${kto(s).nazwa}${kto(s).rola === 'biuro' ? ', biuro projektów' : ''}`;
}
const powodDla = (s, r, o) => { const w = dopasuj(s, r.slowa).find((x) => x.osoba.id === o.id); const n = w.dowody.filter((d) => d.typ === 'Publikacja').length; const ich = pl(o, 'Pani', 'Pana'); return n ? `Znaleźliśmy ${ile(n, `${ich} publikację`, `${ich} publikacje`, `${ich} publikacji`)} na tematy: ${w.zgodne.join(', ')} (źródło: ${zrodlaPublikacji(w)}).` : `${kto(s).nazwa} ${kto(s).rola === 'naukowiec' ? 'wskazała' : 'wskazał'} ${pl(o, 'Panią', 'Pana')} do tej roli.`; };

export const AKCJE = {
  pobierzNabory(s) { // WF-07
    tylko(s, 'biuro'); const dodane = ZE_ZRODLA.filter((n) => !s.nabory.some((x) => x.id === n.id)); s.nabory.push(...structuredClone(dodane));
    return dodane.length ? `Dodano ${ile(dodane.length, 'nowy nabór', 'nowe nabory', 'nowych naborów')}.` : 'Nie ma nowych naborów.';
  },
  utworzProjekt(s, { naborId, nazwa }) { // WF-10, WF-22
    tylko(s, 'biuro', 'naukowiec'); const n = znajdz(s.nabory, naborId, 'nabór');
    if (statusNaboru(n, s.dzis) === 'Zamknięty') blad('Nabór jest zamknięty. Nie można przygotować do niego projektu.');
    const ja = kto(s).osobaId || null; const id = nowe(s, 'p');
    const p = { id, nazwa: (nazwa || n.projekt).trim(), temat: n.tytul, naborId, naborOpis: '', budzet: n.budzet, etap: 'Przygotowanie', wynik: { stan: 'Nie oceniano' }, kierownikId: ja, opiekun: ja ? '' : kto(s).nazwa, autorId: ja, zgloszony: !ja, pulpit: !ja, lata: '', zlozono: '', zespol: { stan: 'W trakcie kompletowania' }, historia: [], role: ja ? [] : n.role.map((r, i) => ({ id: `r${i + 1}`, nazwa: r.nazwa, krotko: r.nazwa, slowa: [...r.slowa], etat: r.etat })) };
    s.projekty.push(p); wpis(s, p, ja ? 'Utworzono propozycję zespołu' : 'Utworzono projekt z naboru');
    if (ja) { const o = osobaZ(s, ja); p.role.push({ id: 'r1', nazwa: pl(o, 'Kierowniczka', 'Kierownik'), krotko: 'Kierownictwo', slowa: [...n.slowa], etat: 0.2 }); s.zaproszenia.push({ id: nowe(s, 'z'), token: '', projektId: id, rolaId: 'r1', osobaId: ja, status: 'Zgoda', wyslano: s.dzis, wazneDo: dodajDni(s.dzis, 14), zaangazowanie: '0,2 etatu', dni: 14, wiadomosc: '', powod: '', odpowiedz: { data: s.dzis, sposob: pl(o, 'autorka zespołu', 'autor zespołu'), tekst: '' }, otwarto: 0, przypomnienia: 0, przypomniano: '' }); }
    return { id, t: ja ? 'Utworzono propozycję. Teraz zaproś osoby.' : `Utworzono projekt „${p.nazwa}”.` };
  },
  dodajRole(s, { projektId, nazwa, slowa }) {
    const p = znajdz(s.projekty, projektId, 'projekt'); prowadzacy(s, p); sklad(p);
    if (!nazwa.trim() || !slowaZ(slowa).length) blad('Podaj nazwę roli i co najmniej jedno słowo kluczowe.');
    const r = { id: nowe(s, 'r'), nazwa: nazwa.trim(), krotko: nazwa.trim(), slowa: slowaZ(slowa), etat: 0.2 }; p.role.push(r); wpis(s, p, `Dodano rolę: ${r.nazwa}`); cofnijZespol(s, p); return { id: r.id, t: 'Dodano rolę.' };
  },
  usunRole(s, { projektId, rolaId }) {
    const p = znajdz(s.projekty, projektId, 'projekt'); prowadzacy(s, p); sklad(p); const r = znajdz(p.role, rolaId, 'rola');
    if (aktywne(s, projektId, rolaId)) blad('Najpierw wycofaj zaproszenie dla tej roli.'); if (p.role.length === 1) blad('Projekt musi mieć co najmniej jedną rolę.');
    p.role = p.role.filter((x) => x.id !== rolaId); s.zaproszenia = s.zaproszenia.filter((z) => !(z.projektId === projektId && z.rolaId === rolaId)); wpis(s, p, `Usunięto rolę: ${r.nazwa}`); cofnijZespol(s, p); return 'Usunięto rolę.';
  },
  zmienSlowa(s, { projektId, rolaId, slowa }) { // WF-11
    const p = znajdz(s.projekty, projektId, 'projekt'); prowadzacy(s, p); const l = slowaZ(slowa); if (!l.length) blad('Podaj co najmniej jedno słowo kluczowe.');
    znajdz(p.role, rolaId, 'rola').slowa = l; return 'Przeliczono listę kandydatów.';
  },
  zapiszSzkic(s, { projektId, rolaId, osobaId, zaangazowanie = '0,2 etatu, 24 mies.', wiadomosc, dni = 14, cicho }) {
    const p = znajdz(s.projekty, projektId, 'projekt'); prowadzacy(s, p); sklad(p); const r = znajdz(p.role, rolaId, 'rola'); const o = znajdz(s.osoby, osobaId, 'osoba');
    if (aktywne(s, projektId, rolaId)) blad('Ta rola ma już aktywne zaproszenie.'); if (zajete(s, p).includes(osobaId)) blad('Ta osoba ma już rolę w tym projekcie.');
    const byl = szkicRoli(s, projektId, rolaId); const ten = byl?.osobaId === osobaId;
    const d = { zaangazowanie: ten && cicho ? byl.zaangazowanie : zaangazowanie, wiadomosc: wiadomosc ?? (ten ? byl.wiadomosc : domyslnaWiadomosc(s, p, r, o)), dni: Number(dni) };
    if (byl) Object.assign(byl, d, { osobaId }); else s.zaproszenia.push({ id: nowe(s, 'z'), token: '', projektId, rolaId, osobaId, status: 'Szkic', wyslano: '', wazneDo: '', powod: '', odpowiedz: null, otwarto: 0, przypomnienia: 0, przypomniano: '', ...d });
    return cicho ? null : 'Zapisano szkic.';
  },
  zapros(s, { projektId, rolaId, osobaId, zaangazowanie, wiadomosc, dni, token }) { // WF-16
    const p = znajdz(s.projekty, projektId, 'projekt'); prowadzacy(s, p); sklad(p); const r = znajdz(p.role, rolaId, 'rola'); const o = znajdz(s.osoby, osobaId, 'osoba');
    if (aktywne(s, projektId, rolaId)) blad('Ta rola ma już aktywne zaproszenie.'); // RB-6
    if (zajete(s, p).includes(osobaId)) blad('Ta osoba ma już rolę w tym projekcie.'); // RB-5
    if (!zaangazowanie.trim()) blad('Podaj zaangażowanie.');
    s.zaproszenia = s.zaproszenia.filter((z) => !(z.projektId === projektId && z.rolaId === rolaId && z.status === 'Szkic'));
    s.zaproszenia.push({ id: nowe(s, 'z'), token, projektId, rolaId, osobaId, status: 'Brak odpowiedzi', wyslano: s.dzis, wazneDo: dodajDni(s.dzis, Number(dni)), zaangazowanie: zaangazowanie.trim(), dni: Number(dni), wiadomosc, powod: powodDla(s, r, o), odpowiedz: null, otwarto: 0, przypomnienia: 0, przypomniano: '' });
    wpis(s, p, `Wysłano zaproszenie: ${o.nazwa}`); cofnijZespol(s, p); return { t: `Wysłano zaproszenie: ${o.nazwa}.`, href: `/odpowiedz/${token}`, label: 'Skopiuj link' };
  },
  przypomnij(s, { id }) { // WF-21
    const z = znajdz(s.zaproszenia, id, 'zaproszenie'); const p = znajdz(s.projekty, z.projektId, 'projekt'); prowadzacy(s, p);
    if (statusZaproszenia(z, s.dzis) !== 'Brak odpowiedzi') blad('Przypomnienie można wysłać tylko, gdy brakuje odpowiedzi, a link jest ważny.');
    if (z.przypomniano === s.dzis) blad('Dziś wysłano już przypomnienie.'); z.przypomnienia += 1; z.przypomniano = s.dzis; const o = osobaZ(s, z.osobaId); wpis(s, p, `Wysłano przypomnienie: ${o.nazwa}`);
    return { t: `Wysłano przypomnienie: ${o.nazwa}.`, href: `/odpowiedz/${z.token}`, label: 'Skopiuj link' };
  },
  wycofaj(s, { id }) {
    const z = znajdz(s.zaproszenia, id, 'zaproszenie'); const p = znajdz(s.projekty, z.projektId, 'projekt'); prowadzacy(s, p); sklad(p); const o = osobaZ(s, z.osobaId);
    if (o.id === p.autorId) blad('Nie możesz usunąć z zespołu siebie.');
    if (z.status === 'Szkic') { s.zaproszenia = s.zaproszenia.filter((x) => x.id !== id); return 'Usunięto szkic.'; }
    z.status = 'Wycofane'; wpis(s, p, `Wycofano zaproszenie: ${o.nazwa}`); cofnijZespol(s, p); return 'Wycofano zaproszenie. Rola jest znów wolna.';
  },
  odpiszNaPytanie(s, { id, tekst }) {
    const z = znajdz(s.zaproszenia, id, 'zaproszenie'); const p = znajdz(s.projekty, z.projektId, 'projekt'); prowadzacy(s, p);
    if (statusZaproszenia(z, s.dzis) !== 'Pytanie') blad('To zaproszenie nie ma otwartego pytania.'); if (!tekst.trim()) blad('Wpisz odpowiedź.');
    z.status = 'Brak odpowiedzi'; z.odpBiura = tekst.trim(); z.pytanie = z.odpowiedz.tekst; wpis(s, p, `Odpowiedź na pytanie: ${osobaZ(s, z.osobaId).nazwa}`); return { t: 'Wysłano odpowiedź.', href: `/odpowiedz/${z.token}`, label: 'Skopiuj link' };
  },
  odpowiedz(s, { id, token, wybor, tekst = '' }) { // WF-17, WF-18, WF-19, WF-20: przez link bez konta albo po zalogowaniu
    const konto = !token; const z = (konto ? s.zaproszenia.find((x) => x.id === id && x.osobaId === kto(s).osobaId) : s.zaproszenia.find((x) => x.token && x.token === token)) || blad('To zaproszenie nie istnieje.');
    if (!linkWazny(z, s.dzis)) blad('Zaproszenie wygasło. Odpowiedź nie została zapisana.'); if (!['Zgoda', 'Odmowa', 'Pytanie'].includes(wybor)) blad('Wybierz odpowiedź.'); if (wybor === 'Pytanie' && !tekst.trim()) blad('Wpisz pytanie w polu wiadomości.');
    const p = znajdz(s.projekty, z.projektId, 'projekt'); const o = osobaZ(s, z.osobaId); if (p.etap !== 'Przygotowanie') blad('Wniosek został już złożony. Skontaktuj się z biurem.');
    const inne = aktywne(s, p.id, z.rolaId); if (wybor !== 'Odmowa' && inne && inne.id !== z.id) blad('Ta rola jest już zajęta przez inną osobę.'); if (wybor !== 'Odmowa' && p.role.some((r) => r.id !== z.rolaId && aktywne(s, p.id, r.id)?.osobaId === o.id)) blad('Ta osoba ma już inną rolę w tym projekcie.');
    const byla = z.status === 'Zgoda'; z.status = wybor; z.odpowiedz = { data: s.dzis, sposob: konto ? 'przez konto' : 'przez link', tekst: tekst.trim() };
    wpis(s, p, `${{ Zgoda: 'Zgoda na udział', Odmowa: 'Odmowa udziału', Pytanie: 'Pytanie o udział' }[wybor]} ${konto ? 'przez konto' : 'przez link'}`, o.nazwa); if (byla && wybor !== 'Zgoda') cofnijZespol(s, p, o.nazwa);
    return 'Zapisano odpowiedź.';
  },
  zapiszUzasadnienie(s, { projektId, uzasadnienie }) { const p = znajdz(s.projekty, projektId, 'projekt'); prowadzacy(s, p); p.zespol.uzasadnienie = uzasadnienie; return 'Zapisano szkic.'; },
  zgloszZespol(s, { projektId, uzasadnienie }) { // RB-3, WF-22
    const p = znajdz(s.projekty, projektId, 'projekt'); prowadzacy(s, p); sklad(p); if (['Czeka na decyzję', 'Zatwierdzony'].includes(p.zespol.stan)) blad('Ten zespół został już zgłoszony.');
    if (!komplet(s, p)) blad('Nie każda rola ma osobę z zapisaną zgodą.'); if (!uzasadnienie.trim()) blad('Dodaj uzasadnienie.');
    p.zespol = { stan: 'Czeka na decyzję', uzasadnienie: uzasadnienie.trim(), zglosil: kto(s).nazwa, zglosilId: kto(s).osobaId || null, data: s.dzis }; p.zgloszony = true; if (p.autorId) { p.pulpit = true; p.opiekun ||= 'Do ustalenia'; } wpis(s, p, 'Zgłoszono zespół do zatwierdzenia'); return 'Przekazano zespół koordynatorce.';
  },
  decyzja(s, { projektId, wybor, komentarz }) { // WF-23, RB-4
    tylko(s, 'koordynator'); const p = znajdz(s.projekty, projektId, 'projekt'); if (p.zespol.stan !== 'Czeka na decyzję') blad('Ten zespół nie czeka na decyzję.');
    if (!['Zatwierdzony', 'Zwrócony do poprawy', 'Odrzucony'].includes(wybor)) blad('Wybierz decyzję.'); if (wybor !== 'Zatwierdzony' && !komentarz.trim()) blad('Przy zwrocie i odrzuceniu komentarz jest wymagany.');
    p.zespol = { ...p.zespol, stan: wybor, komentarz: komentarz.trim(), szkic: undefined }; wpis(s, p, `${{ Zatwierdzony: 'Zatwierdzono zespół', 'Zwrócony do poprawy': 'Zwrócono zespół do poprawy', Odrzucony: 'Odrzucono propozycję zespołu' }[wybor]}${komentarz.trim() ? `: ${komentarz.trim()}` : ''}`);
    return { Zatwierdzony: 'Zespół zatwierdzony.', 'Zwrócony do poprawy': 'Zespół wrócił do poprawy.', Odrzucony: 'Propozycja odrzucona.' }[wybor];
  },
  zapiszWynik(s, { projektId, stan, punkty }) { // WF-25
    tylko(s, 'biuro'); const p = znajdz(s.projekty, projektId, 'projekt'); if (p.etap !== 'Ocena') blad('Wynik można zapisać tylko na etapie „Ocena”.');
    const x = Number(String(punkty).replace(',', '.')); if (String(punkty).trim() === '' || !(x >= 0 && x <= 15)) blad('Podaj punkty od 0 do 15.'); if (!['Pozytywny', 'Negatywny'].includes(stan)) blad('Wybierz wynik.');
    p.wynik = { stan, punkty: String(punkty).trim().replace('.', ',') }; wpis(s, p, `Wynik oceny: ${stan.toLowerCase()}, ${p.wynik.punkty} z 15 pkt`); return 'Zapisano wynik oceny.';
  },
  zmienEtap(s, { projektId, cel }) {
    tylko(s, 'biuro'); const p = znajdz(s.projekty, projektId, 'projekt'); const b = blokadaEtapu(s, p, cel); if (b) blad(b);
    wpis(s, p, cel === 'Ocena' ? 'Złożono wniosek' : `Etap projektu: ${cel}`); p.etap = cel; if (cel === 'Ocena') { p.wynik = { stan: 'Czeka na wynik' }; p.zlozono = s.dzis; } if (cel === 'Realizacja' && !p.lata) p.lata = `od ${s.dzis.slice(0, 4)}`; return `Projekt „${p.nazwa}” jest teraz na etapie: ${cel.toLowerCase()}.`;
  },
  dodajDokument(s, { projektId, nazwa, rodzaj, typ, tresc, objetosc, plikId, nazwaPliku }) {
    const p = znajdz(s.projekty, projektId, 'projekt'); if (kto(s).rola !== 'biuro') prowadzacy(s, p); if (!nazwa.trim()) blad('Podaj nazwę dokumentu.'); if (!RODZAJE.includes(rodzaj)) blad('Wybierz rodzaj dokumentu.'); if (!['DOCX', 'XLSX', 'PDF'].includes(typ)) blad('Nieobsługiwany typ pliku.'); if (plikId && !/^[a-f0-9]{32}$/.test(plikId)) blad('Nieprawidłowy plik.');
    s.dokumenty.push({ id: nowe(s, 'd'), typ, nazwa: nazwa.trim(), projektId, rodzaj, autor: kto(s).nazwa, data: s.dzis, objetosc, tresc: tresc.trim() || 'Bez opisu.', wersja: 'wersja 1', oryginalId: null, czesci: [], ...(plikId ? { plikId, nazwaPliku: String(nazwaPliku).slice(0, 150) } : {}) }); wpis(s, p, `Dodano dokument: ${nazwa.trim()}`); return { t: 'Dodano dokument.', href: `/projekty/${p.id}/dokumenty`, label: 'Zobacz w projekcie' };
  },
  kopiujDokument(s, { id, projektId, czesci = [] }) { // WF-28
    tylko(s, 'biuro'); const d = znajdz(s.dokumenty, id, 'dokument'); const p = znajdz(s.projekty, projektId, 'projekt'); if (d.projektId === projektId) blad('Ten dokument jest już w tym projekcie.'); if (d.czesci.length && !czesci.length) blad('Zaznacz co najmniej jedną część do skopiowania.');
    s.dokumenty.push({ ...structuredClone(d), id: nowe(s, 'd'), projektId, autor: kto(s).nazwa, data: s.dzis, wersja: 'wersja 1', oryginalId: d.id, czesci: [...czesci] }); wpis(s, p, `Skopiowano dokument: ${d.nazwa}`); return { t: `Skopiowano do projektu „${p.nazwa}”.`, href: `/projekty/${p.id}/dokumenty`, label: 'Zobacz kopię' };
  },
  zapiszProfil(s, { osobaId, dane }) { // WF-04
    tylko(s, 'naukowiec'); if (kto(s).osobaId !== osobaId) blad('Możesz edytować tylko własny profil.'); const o = znajdz(s.osoby, osobaId, 'osoba');
    for (const k of ['kompetencje', 'zainteresowania', 'doswiadczenie', 'dostepnosc', 'od', 'do', 'chce']) if (k in dane) o[k] = typeof dane[k] === 'string' ? dane[k].trim() : dane[k];
    for (const p of o.publikacje) if (dane.aktywne) p.aktywna = dane.aktywne.includes(p.id); // WF-05
    o.podano = s.dzis; o.zmiany.unshift({ data: s.dzis, opis: 'Zapisano zmiany w profilu' }); return 'Zapisano profil.';
  },
  pobierzProfil(s, { osobaId }) { tylko(s, 'naukowiec'); if (kto(s).osobaId !== osobaId) blad('Możesz pobrać dane tylko do własnego profilu.'); const o = osobaZ(s, osobaId); o.badap = s.dzis; o.orcidData = s.dzis; return 'Pobrano dane. Nie ma nowych publikacji.'; },
  dodajUdzial(s, { osobaId, projekt, rola, lata }) { tylko(s, 'naukowiec'); if (kto(s).osobaId !== osobaId) blad('Możesz edytować tylko własny profil.'); if (!projekt.trim() || !rola.trim()) blad('Podaj projekt i rolę.'); osobaZ(s, osobaId).udzialy.push({ projekt: projekt.trim(), rola: rola.trim(), lata: lata.trim(), slowa: [], dowod: null, opis: 'Wpis z profilu' }); return 'Dodano projekt. Biuro potwierdzi go dokumentem.'; },
  potwierdzUdzial(s, { osobaId, i, dowod, opis }) { tylko(s, 'biuro'); const u = znajdz(s.osoby, osobaId, 'osoba').udzialy[i] || blad('Nie znaleziono wpisu.'); if (!opis.trim()) blad('Podaj nazwę dokumentu.'); u.dowod = dowod; u.opis = opis.trim(); osobaZ(s, osobaId).zmiany.unshift({ data: s.dzis, opis: `Potwierdzono udział w projekcie „${u.projekt}”` }); return 'Potwierdzono udział w projekcie.'; },
  poprosODane(s, { osobaId }) { tylko(s, 'biuro', 'naukowiec'); const o = znajdz(s.osoby, osobaId, 'osoba'); o.prosba = s.dzis; return `Wysłano prośbę o uzupełnienie profilu: ${o.nazwa}.`; },
};

// Wykonuje akcję na kopii stanu. Błąd reguły nie zmienia stanu.
export function wykonaj(stan, nazwa, dane = {}, ja = stan.ja) { if (!Object.hasOwn(AKCJE, nazwa)) blad('Nieznane działanie.'); const s = structuredClone(stan); s.ja = ja; const wynik = AKCJE[nazwa](s, dane); return { stan: s, wynik }; }

// WN-2: każda osoba dostaje z serwera tylko te dane, które może zobaczyć.
export function widokDla(stan, ja) {
  const s = { ...stan, ja }; const id = ja.osobaId;
  const bezSzkicu = (p) => (ja.rola === 'koordynator' ? p : { ...p, zespol: { ...p.zespol, szkic: undefined } });
  if (ja.rola !== 'naukowiec') {
    const projekty = widoczne(s).map(bezSzkicu); const moje = new Set(projekty.map((p) => p.id));
    return { ja, dzis: s.dzis, nabory: s.nabory, osoby: s.osoby, projekty, zaproszenia: s.zaproszenia.filter((z) => moje.has(z.projektId)).map((z) => (ja.rola === 'biuro' ? z : { ...z, token: '' })), dokumenty: s.dokumenty.filter((d) => moje.has(d.projektId)) };
  }
  const widz = new Set(widoczne(s).map((p) => p.id)); const autor = new Set(s.projekty.filter((p) => p.autorId === id).map((p) => p.id));
  const doMnie = s.zaproszenia.filter((z) => z.osobaId === id && !['Szkic', 'Wycofane'].includes(z.status)); const zapr = new Set(doMnie.map((z) => z.projektId));
  return { ja, dzis: s.dzis, nabory: s.nabory, osoby: s.osoby.map((o) => (o.id === id ? o : { ...o, zmiany: [], prosba: undefined })),
    projekty: s.projekty.filter((p) => widz.has(p.id) || zapr.has(p.id)).map((p) => (widz.has(p.id) ? bezSzkicu(p) : { ...p, historia: [], zespol: { stan: p.zespol.stan }, role: p.role.filter((r) => doMnie.some((z) => z.projektId === p.id && z.rolaId === r.id)) })),
    zaproszenia: s.zaproszenia.filter((z) => autor.has(z.projektId) || z.osobaId === id ? !(z.status === 'Szkic' && !autor.has(z.projektId)) : widz.has(z.projektId) && z.status === 'Zgoda').map((z) => (autor.has(z.projektId) ? z : { ...z, token: '', ...(z.osobaId === id ? {} : { wiadomosc: '', powod: '', odpowiedz: z.odpowiedz && { ...z.odpowiedz, tekst: '' } }) })),
    dokumenty: s.dokumenty.filter((d) => widz.has(d.projektId)) };
}
// Dane na stronę z linku: tylko jedno zaproszenie (WN-1).
export function widokLinku(s, token) {
  const z = s.zaproszenia.find((x) => x.token && x.token === token); if (!z) return null; return szczegolyZaproszenia(s, z);
}
export function szczegolyZaproszenia(s, z) {
  const p = projektZ(s, z.projektId); const o = osobaZ(s, z.osobaId); const k = osobaZ(s, p.kierownikId); const n = s.nabory.find((x) => x.id === p.naborId);
  return { osoba: { nazwa: o.nazwa, tytul: o.tytul, plec: o.plec }, temat: p.temat, rola: p.role.find((r) => r.id === z.rolaId)?.nazwa || '', zaangazowanie: z.zaangazowanie, kierownik: k ? { nazwa: k.nazwa, tytul: k.tytul, plec: k.plec } : null, termin: n?.termin || null, kontakt: p.autorId && !p.zgloszony ? osobaZ(s, p.autorId).nazwa : `${p.opiekun}, biuro projektów`, powod: z.powod, status: statusZaproszenia(z, s.dzis), wazneDo: z.wazneDo, wazny: linkWazny(z, s.dzis) && p.etap === 'Przygotowanie', odpowiedz: z.odpowiedz, pytanie: z.pytanie || '', odpBiura: z.odpBiura || '' };
}
