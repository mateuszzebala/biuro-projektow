import test from 'node:test';
import assert from 'node:assert/strict';
import { stanPoczatkowy } from '../lib/dane.js';
import { wykonaj, dopasuj, kandydaci, aktywne, statusZaproszenia, statusNaboru, blokadaEtapu, szukajDokumentow, widokDla, widokLinku, ETAPY } from '../lib/logika.js';

const B = { rola: 'biuro', nazwa: 'Jakub Mazur', osobaId: null }; const K = { rola: 'koordynator', nazwa: 'Barbara Wieczorek', osobaId: null }; const N = (id) => ({ rola: 'naukowiec', nazwa: id, osobaId: id }); const GOSC = { rola: 'gosc', nazwa: '' };
const start = () => ({ ...stanPoczatkowy(), dzis: '2026-12-16' });
const po = (s, ...kroki) => kroki.reduce((x, [ja, n, d]) => wykonaj(x, n, d, ja).stan, s);
const P = (s, id) => s.projekty.find((p) => p.id === id);
const zapros = (osobaId, rolaId = 'r5', token = 't1') => [B, 'zapros', { projektId: 'p-cieplo', rolaId, osobaId, zaangazowanie: '0,2 etatu', wiadomosc: '', dni: 14, token }];
const link = (token, wybor, tekst = '') => [GOSC, 'odpowiedz', { token, wybor, tekst }];
const pelny = () => po(start(), link('t-z4', 'Zgoda'), zapros('nowak'), link('t1', 'Zgoda'));
const zglos = [B, 'zgloszZespol', { projektId: 'p-cieplo', uzasadnienie: 'x' }]; const zatw = [K, 'decyzja', { projektId: 'p-cieplo', wybor: 'Zatwierdzony', komentarz: '' }];

test('WF-04, WF-05: zmiany w profilu, wyłączona publikacja nie wpływa na dopasowanie', () => {
  const s = po(start(), [N('wilk'), 'zapiszProfil', { osobaId: 'wilk', dane: { dostepnosc: '0,1 etatu', aktywne: ['wilk-2'] } }]);
  assert.equal(dopasuj(s, ['wyjaśnialna ai']).find((x) => x.osoba.id === 'wilk').zgodne.length, 0); assert.equal(s.osoby.find((o) => o.id === 'wilk').dostepnosc, '0,1 etatu');
});
test('WF-07: ponowne pobranie nie dubluje naborów', () => { const s = po(start(), [B, 'pobierzNabory'], [B, 'pobierzNabory']); assert.equal(s.nabory.length, 8); assert.equal(new Set(s.nabory.map((n) => n.id)).size, 8); });
test('WF-10: projekt powstaje na etapie Przygotowanie, zamknięty nabór jest zablokowany', () => {
  const { stan, wynik } = wykonaj(start(), 'utworzProjekt', { naborId: 'n-odzysk' }, B); assert.equal(P(stan, wynik.id).etap, 'Przygotowanie'); assert.equal(statusNaboru(stan.nabory.find((n) => n.id === 'n-odzysk'), stan.dzis), 'Otwarty');
  assert.throws(() => wykonaj(stan, 'utworzProjekt', { naborId: 'n-biomasa' }, B), /zamknięty/);
});
test('WF-12, WF-13: kolejność, źródła i pominięcie słów wpisanych tylko w profilu', () => {
  const s = start(); const w = kandydaci(s, P(s, 'p-cieplo'), P(s, 'p-cieplo').role[4]); assert.deepEqual(w.map((x) => [x.osoba.id, x.zgodne.length]), [['nowak', 4], ['zielinski', 3], ['kowalski', 1]]); assert.ok(w.every((x) => x.dowody.every((d) => d.zrodlo)));
  s.osoby.find((o) => o.id === 'krol').kompetencje.push('hydrologia'); assert.equal(dopasuj(s, ['hydrologia'])[0].zgodne.length, 0);
});
test('WF-18, WF-19: odpowiedź przez konto i przez link, zmiana na odmowę zwalnia rolę', () => {
  const s = po(start(), [N('kaminski'), 'odpowiedz', { id: 'z4', wybor: 'Zgoda' }]); assert.equal(aktywne(s, 'p-cieplo', 'r4').odpowiedz.sposob, 'przez konto');
  assert.equal(aktywne(po(s, link('t-z4', 'Odmowa')), 'p-cieplo', 'r4'), undefined);
  assert.throws(() => po(start(), [N('nowak'), 'odpowiedz', { id: 'z4', wybor: 'Zgoda' }]), /nie istnieje/);
});
test('RB-1, RB-3, SW-4: wygasły link nie jest zgodą i blokuje zgłoszenie', () => {
  const s = { ...start(), dzis: '2026-12-30' }; assert.equal(statusZaproszenia(s.zaproszenia.find((z) => z.id === 'z4'), s.dzis), 'Link wygasł'); assert.equal(aktywne(s, 'p-cieplo', 'r4'), undefined);
  assert.throws(() => po(s, link('t-z4', 'Zgoda')), /wygasło/); assert.throws(() => po(s, zglos), /Nie każda rola/);
});
test('RB-5, RB-6: jedna rola na osobę i jedno aktywne zaproszenie na rolę', () => { assert.throws(() => po(start(), zapros('majewska')), /ma już rolę/); assert.throws(() => po(start(), zapros('nowak'), zapros('zielinski', 'r5', 't2')), /aktywne zaproszenie/); });
test('WF-22: zgłoszenie wymaga uzasadnienia', () => { assert.throws(() => po(pelny(), [B, 'zgloszZespol', { projektId: 'p-cieplo', uzasadnienie: ' ' }]), /uzasadnienie/); });
test('WF-23, RB-4: decyduje tylko koordynator, a zwrot wymaga komentarza', () => {
  const d = { projektId: 'p-lozyska', wybor: 'Zwrócony do poprawy', komentarz: '' }; assert.throws(() => po(start(), [B, 'decyzja', { ...d, wybor: 'Zatwierdzony' }]), /uprawnień/); assert.throws(() => po(start(), [K, 'decyzja', d]), /wymagany/);
  assert.equal(P(po(start(), [K, 'decyzja', { ...d, komentarz: 'Za mało czasu' }]), 'p-lozyska').zespol.stan, 'Zwrócony do poprawy');
});
test('RB-7: zmiana składu cofa zatwierdzenie', () => { const s = po(pelny(), zglos, zatw); assert.equal(P(s, 'p-cieplo').zespol.stan, 'Zatwierdzony'); assert.equal(P(po(s, link('t1', 'Odmowa')), 'p-cieplo').zespol.stan, 'W trakcie kompletowania'); });
test('WF-25, SW-5: dozwolone są tylko przejścia z tabeli', () => {
  const s = po(pelny(), zglos, zatw); assert.equal(blokadaEtapu(s, P(s, 'p-cieplo'), 'Ocena'), null); assert.match(blokadaEtapu(s, P(s, 'p-cieplo'), 'Realizacja'), /Nie można/);
  assert.throws(() => po({ ...s, dzis: '2027-04-01' }, [B, 'zmienEtap', { projektId: 'p-cieplo', cel: 'Ocena' }]), /zamknięty/);
  const w = po(s, [B, 'zapiszWynik', { projektId: 'p-biomasa', stan: 'Negatywny', punkty: '9,5' }]); assert.match(blokadaEtapu(w, P(w, 'p-biomasa'), 'Realizacja'), /pozytywny/); assert.equal(P(po(w, [B, 'zmienEtap', { projektId: 'p-biomasa', cel: 'Odrzucenie' }]), 'p-biomasa').etap, 'Odrzucenie'); assert.ok(ETAPY.every((e) => s.projekty.some((p) => p.etap === e)));
});
test('WF-27: wyszukiwanie uwzględnia odmianę', () => { const w = szukajDokumentow({ ...start(), ja: B }, 'ryzyko zbiornik', { etapy: ['Realizacja', 'Zakończenie', 'Odrzucenie'] }); assert.equal(w[0].d.nazwa, 'Analiza ryzyka, rozdział 3.2'); assert.equal(w.length, 4); });
test('WF-28: kopia wskazuje oryginał, a oryginał się nie zmienia', () => { const s = start(); const w = po(s, [B, 'kopiujDokument', { id: 'd1', projektId: 'p-cieplo', czesci: ['Metoda oceny ryzyka'] }]); assert.equal(w.dokumenty.at(-1).oryginalId, 'd1'); assert.deepEqual(w.dokumenty[0], s.dokumenty[0]); });
test('WN-1: link pokazuje jedno zaproszenie, a pusty token niczego nie otwiera', () => { const s = start(); assert.equal(widokLinku(s, 't-z4').osoba.nazwa, 'Paweł Kamiński'); assert.equal(widokLinku(s, ''), null); assert.equal(widokLinku(s, undefined), null); assert.throws(() => po(s, link('', 'Zgoda')), /nie istnieje/); });
test('WN-2: naukowiec nie zmienia cudzych danych i ich nie dostaje', () => {
  const s = start(); assert.throws(() => po(s, [N('wilk'), 'zapiszProfil', { osobaId: 'nowak', dane: {} }]), /własny/); assert.throws(() => po(s, [N('wilk'), 'zapros', zapros('nowak')[2]]), /nie może zmieniać/);
  const k = widokDla(s, N('kaminski')); assert.ok(k.projekty.some((p) => p.id === 'p-cieplo' && p.historia.length === 0)); assert.ok(k.zaproszenia.every((z) => z.token === '')); assert.ok(!k.projekty.some((p) => p.id === 'p-lozyska'));
  assert.ok(!widokDla(s, B).projekty.some((p) => p.id === 'p-przekladnie')); assert.ok(widokDla(s, K).zaproszenia.every((z) => z.token === '')); assert.throws(() => wykonaj(s, 'constructor', {}, B), /Nieznane/);
});
