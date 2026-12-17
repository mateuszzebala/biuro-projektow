// Dane startowe (wymagania.md, rozdział 9).
const pub = (tytul, rok, slowa, zrodla, aktywna = true) => ({ tytul, rok, slowa, zrodla, aktywna });
const B = ['BaDAP']; const O = ['ORCID']; const BO = ['BaDAP', 'ORCID'];
const udz = (projekt, rola, lata, slowa, dowod, opis) => ({ projekt, rola, lata, slowa, dowod, opis });
const osoba = (id, plec, tytul, nazwa, dopelniacz, celownik, wydzial, krotko, d = {}) => ({
  id, plec, tytul, nazwa, dopelniacz, celownik, wydzial, krotko, orcid: '', kompetencje: [], zainteresowania: [], doswiadczenie: '', opis: '', dostepnosc: '', od: '', do: '', podano: '', chce: true, badap: '2026-12-16', orcidData: '2026-12-15', zmiany: [], ...d,
  publikacje: (d.publikacje || []).map((p, i) => ({ id: `${id}-${i + 1}`, ...p })), udzialy: d.udzialy || [],
});

const osoby = [
  osoba('majewska', 'k', 'dr hab. inż.', 'Anna Majewska', 'Anny Majewskiej', 'Annie Majewskiej', 'Wydział Energetyki i Paliw', 'Energetyka i Paliwa', {
    orcid: '0000-0003-1187-5520', kompetencje: ['wymiana ciepła', 'wymienniki ciepła'], dostepnosc: '0,2 etatu', od: '1.04.2027', do: '31.03.2029', podano: '2026-11-20', opis: 'Bada wymianę ciepła w gruncie i w zbiornikach.',
    publikacje: [pub('Straty ciepła w zbiornikach podziemnych', 2025, ['wymienniki ciepła', 'magazynowanie ciepła'], B), pub('Wymiana ciepła w gruncie wokół sond', 2024, ['wymiana ciepła', 'wymienniki ciepła'], BO)],
    udzialy: [udz('Wymienniki gruntowe', 'Kierowniczka', '2021–2024', ['wymiana ciepła', 'wymienniki ciepła'], 'umowa', 'Umowa z 1.03.2021')] }),
  osoba('dabrowski', 'm', 'dr inż.', 'Michał Dąbrowski', 'Michała Dąbrowskiego', 'Michałowi Dąbrowskiemu', 'Wydział Informatyki, Elektroniki i Telekomunikacji', 'Elektronika', {
    orcid: '0000-0001-7342-0916', kompetencje: ['czujniki światłowodowe', 'monitoring'], dostepnosc: '0,3 etatu', od: '1.01.2027', do: '31.12.2028', podano: '2026-11-28', opis: 'Buduje systemy pomiarowe dla kopalń.',
    publikacje: [pub('Światłowodowy pomiar odkształceń w otworach', 2025, ['czujniki światłowodowe', 'monitoring'], BO), pub('Pomiar zapylenia w wyrobiskach', 2023, ['zapylenie', 'monitoring'], O)],
    udzialy: [udz('Pomiar zapylenia', 'Kierownik', '2025–2028', ['czujniki światłowodowe', 'monitoring'], 'umowa', 'Umowa z 3.03.2025')] }),
  osoba('wilk', 'k', 'dr', 'Agnieszka Wilk', 'Agnieszki Wilk', 'Agnieszce Wilk', 'Wydział Informatyki', 'Wydział Informatyki', {
    orcid: '0000-0001-8259-0278', kompetencje: ['uczenie maszynowe', 'wyjaśnialna AI', 'szeregi czasowe'], zainteresowania: ['diagnostyka maszyn', 'energetyka'],
    doswiadczenie: 'Od 8 lat buduję modele, które przewidują awarie maszyn na podstawie danych z czujników. Prowadzę zadanie w projekcie „Model pieca łukowego”.', dostepnosc: '0,4 etatu', od: '1.03.2027', do: '31.12.2028', podano: '2026-12-01',
    publikacje: [pub('Wyjaśnianie decyzji modeli w utrzymaniu ruchu', 2026, ['uczenie maszynowe', 'wyjaśnialna AI'], BO), pub('Wykrywanie anomalii w danych z czujników', 2025, ['uczenie maszynowe', 'szeregi czasowe'], B), pub('Sieci neuronowe dla szeregów czasowych', 2024, ['uczenie maszynowe', 'szeregi czasowe'], O), pub('Rozpoznawanie obrazów mikroskopowych', 2019, ['analiza obrazu'], B, false)],
    udzialy: [udz('Model pieca łukowego', 'Liderka zadania', '2024–2027', ['uczenie maszynowe', 'szeregi czasowe'], 'raport', 'Raport z 2025 roku')] }),
  osoba('kaminski', 'm', 'dr inż.', 'Paweł Kamiński', 'Pawła Kamińskiego', 'Pawłowi Kamińskiemu', 'Wydział Inżynierii Metali i Informatyki Przemysłowej', 'Inżynieria Metali', {
    orcid: '0000-0002-9051-3374',
    publikacje: [pub('Parafiny jako materiały zmiennofazowe', 2025, ['materiały zmiennofazowe', 'przewodnictwo cieplne'], B), pub('Trwałość materiałów zmiennofazowych po 1000 cykli', 2023, ['materiały zmiennofazowe'], B), pub('Proszki metali zwiększające przewodnictwo cieplne', 2021, ['przewodnictwo cieplne', 'metalurgia proszków'], B)] }),
  osoba('jankowska', 'k', 'dr', 'Ewa Jankowska', 'Ewy Jankowskiej', 'Ewie Jankowskiej', 'Wydział Zarządzania', 'Wydział Zarządzania', {
    orcid: '0000-0002-6620-1843', kompetencje: ['analiza ryzyka'],
    publikacje: [pub('Ryzyko inwestycji energetycznych', 2024, ['analiza ryzyka'], BO)] }),
  osoba('nowak', 'k', 'dr inż.', 'Katarzyna Nowak', 'Katarzyny Nowak', 'Katarzynie Nowak', 'Wydział Inżynierii Mechanicznej i Robotyki', 'Inżynieria Mechaniczna', {
    orcid: '0000-0002-4417-3868', kompetencje: ['analiza ryzyka', 'magazynowanie ciepła', 'instalacje ciśnieniowe', 'bezpieczeństwo procesowe', 'drgania'], opis: 'Szuka współpracy przy projektach o przesyłaniu i magazynowaniu ciepła.', dostepnosc: '0,3 etatu', od: '1.04.2027', do: '31.12.2028', podano: '2026-12-02', omowienie: { drgania: 'o pomiarach drgań' },
    zmiany: [{ data: '2026-12-02', opis: 'Zmieniono dostępność na 0,3 etatu' }, { data: '2026-10-14', opis: 'Dodano słowo kluczowe: magazynowanie ciepła' }],
    publikacje: [
      pub('Ocena ryzyka zbiorników gorącej wody', 2026, ['analiza ryzyka', 'magazynowanie ciepła'], BO), pub('Nieszczelności rurociągów ciśnieniowych', 2025, ['instalacje ciśnieniowe'], BO), pub('Bezpieczeństwo procesowe w małych instalacjach', 2024, ['bezpieczeństwo procesowe'], B), pub('Przegląd metod oceny ryzyka procesowego', 2023, ['analiza ryzyka'], B), pub('Pomiary drgań torowisk', 2022, ['drgania'], O),
      pub('Zawory bezpieczeństwa w sieciach gazowych', 2021, ['instalacje ciśnieniowe'], BO), pub('Zużycie uszczelnień w pompach', 2021, ['uszczelnienia'], B), pub('Niezawodność układów chłodzenia', 2020, ['niezawodność'], BO), pub('Modelowanie wycieku gazu w pomieszczeniu', 2020, ['modelowanie przepływu'], O), pub('Przeglądy okresowe maszyn górniczych', 2019, ['utrzymanie ruchu'], B), pub('Trwałość połączeń kołnierzowych', 2019, ['uszczelnienia'], BO), pub('Plan przeglądów sprężarek', 2018, ['utrzymanie ruchu'], B), pub('Błędy operatorów w sterowniach', 2018, ['czynnik ludzki'], O), pub('Symulacja wentylacji hali', 2017, ['modelowanie przepływu'], B), pub('Korozja wymienników ciepła', 2017, ['korozja'], BO), pub('Dobór uszczelek do wysokich temperatur', 2016, ['uszczelnienia'], B), pub('Badania szczelności metodą helową', 2016, ['badania szczelności'], O), pub('Awaryjność przenośników taśmowych', 2015, ['niezawodność'], B), pub('Smarowanie przekładni przemysłowych', 2014, ['utrzymanie ruchu'], O),
    ],
    udzialy: [udz('Pomiar zapylenia', 'Analiza ryzyka', '2025–2028', ['analiza ryzyka'], 'umowa', 'Umowa z 3.03.2025'), udz('Defektoskopia szyn', 'Pomiary terenowe', '2020–2023', ['pomiary terenowe'], null, 'Wpis z BaDAP'), udz('Odzysk litu', 'Autorka części wniosku', '2025', ['pisanie wniosków'], 'wniosek', 'Wniosek, wersja 3')] }),
  osoba('zielinski', 'm', 'dr hab. inż.', 'Piotr Zieliński', 'Piotra Zielińskiego', 'Piotrowi Zielińskiemu', 'Wydział Inżynierii Mechanicznej i Robotyki', 'Inżynieria Mechaniczna', {
    orcid: '0000-0003-2745-6601', kompetencje: ['diagnostyka maszyn', 'bezpieczeństwo procesowe'], dostepnosc: '0,1 etatu', od: '1.02.2027', do: '31.12.2027', podano: '2026-11-12', opis: 'Zajmuje się diagnostyką zbiorników i maszyn w hutach.',
    publikacje: [pub('Ryzyko uszkodzeń zbiorników ciśnieniowych', 2026, ['analiza ryzyka', 'instalacje ciśnieniowe'], B), pub('Ocena stanu zbiorników po 20 latach pracy', 2025, ['instalacje ciśnieniowe'], B), pub('Diagnostyka łożysk tocznych', 2024, ['diagnostyka maszyn'], BO), pub('Analiza ryzyka w walcowni', 2024, ['analiza ryzyka'], B), pub('Bezpieczeństwo procesowe w hutnictwie', 2023, ['bezpieczeństwo procesowe'], B), pub('Próby ciśnieniowe rurociągów hutniczych', 2022, ['instalacje ciśnieniowe'], B), pub('Zabezpieczenia pieców przed wybuchem', 2021, ['bezpieczeństwo procesowe'], B), pub('Skutki awarii butli technicznych', 2020, ['analiza ryzyka', 'instalacje ciśnieniowe'], B), pub('Procedury awaryjne w stalowni', 2019, ['bezpieczeństwo procesowe'], B)],
    udzialy: [udz('Model pieca łukowego', 'Kierownik', '2024–2027', ['diagnostyka maszyn', 'bezpieczeństwo procesowe'], 'raport', 'Raport z 2025 roku')] }),
  osoba('kowalski', 'm', 'dr', 'Marek Kowalski', 'Marka Kowalskiego', 'Markowi Kowalskiemu', 'Wydział Energetyki i Paliw', 'Energetyka i Paliwa', {
    publikacje: [pub('Akumulacja ciepła w złożu kamiennym', 2023, ['magazynowanie ciepła'], O)],
    udzialy: [udz('Kotły na biomasę', 'Kierownik', '2026', ['spalanie biomasy'], 'wniosek', 'Wniosek z 27.10.2026'), udz('Odzysk litu', 'Kierownik', '2025', ['hydrometalurgia', 'metale krytyczne'], 'wniosek', 'Wniosek, wersja 3')] }),
  osoba('krol', 'k', 'dr inż.', 'Magdalena Król', 'Magdaleny Król', 'Magdalenie Król', 'Wydział Informatyki', 'Wydział Informatyki', {
    orcid: '0000-0001-3098-7715', kompetencje: ['wyjaśnialna AI'], dostepnosc: '0,3 etatu', od: '1.03.2027', do: '31.12.2028', podano: '2026-12-11',
    publikacje: [pub('Porównanie metod wyjaśniania modeli', 2025, ['wyjaśnialna AI'], BO), pub('Wyjaśnienia zrozumiałe dla operatora', 2024, ['wyjaśnialna AI', 'czynnik ludzki'], O)] }),
  osoba('wisniewski', 'm', 'dr inż.', 'Tomasz Wiśniewski', 'Tomasza Wiśniewskiego', 'Tomaszowi Wiśniewskiemu', 'Wydział Elektrotechniki, Automatyki, Informatyki i Inżynierii Biomedycznej', 'Elektrotechnika i Automatyka', {
    orcid: '0000-0002-5536-4120', kompetencje: ['analiza sygnałów'],
    publikacje: [pub('Analiza sygnałów z czujników drgań', 2025, ['analiza sygnałów', 'drgania'], BO)],
    udzialy: [udz('Defektoskopia szyn', 'Analiza sygnałów', '2020–2023', ['analiza sygnałów'], 'umowa', 'Umowa z 2.03.2020')] }),
  osoba('pawlak', 'k', 'dr', 'Joanna Pawlak', 'Joanny Pawlak', 'Joannie Pawlak', 'Wydział Inżynierii Mechanicznej i Robotyki', 'Inżynieria Mechaniczna', {
    orcid: '0000-0003-8804-2957', kompetencje: ['drgania', 'analiza sygnałów'], dostepnosc: '0,2 etatu', od: '1.03.2027', do: '28.02.2029', podano: '2026-11-30', omowienie: { drgania: 'o drganiach łożysk' },
    publikacje: [pub('Drgania łożysk przy zmiennym obciążeniu', 2025, ['drgania', 'analiza sygnałów'], B), pub('Widmo drgań łożysk tocznych', 2024, ['drgania', 'analiza sygnałów'], B), pub('Drgania łożysk w pojazdach szynowych', 2023, ['drgania'], B), pub('Pomiar drgań łożysk bez demontażu', 2022, ['drgania', 'pomiary terenowe'], B)],
    udzialy: [udz('Defektoskopia szyn', 'Kierowniczka', '2020–2023', ['drgania', 'pomiary terenowe'], 'umowa', 'Umowa z 2.03.2020')] }),
];

const FT = 'Funding & Tenders';
const rn = (nazwa, slowa, etat = 0.2) => ({ nazwa, slowa, etat });
const nabory = [
  { id: 'n-odzysk', kod: 'HORIZON-CL4-2027-01-12', tytul: 'Odzysk surowców krytycznych z odpadów hutniczych', krotki: 'Odzysk surowców krytycznych', projekt: 'Surowce z odpadów', zrodlo: FT, start: '2026-12-01', termin: '2027-04-22', budzet: 'do 6 mln EUR', wymagania: ['instalacja pilotażowa w hucie', 'ocena wpływu na środowisko'], slowa: ['metale krytyczne', 'hydrometalurgia', 'analiza ryzyka'], role: [rn('Hydrometalurgia', ['hydrometalurgia', 'metale krytyczne']), rn('Analiza ryzyka', ['analiza ryzyka', 'bezpieczeństwo procesowe'])] },
  { id: 'n-cieplo', kod: 'HORIZON-CL5-2027-03-04', tytul: 'Magazynowanie energii cieplnej w sieciach ciepłowniczych', krotki: 'Magazynowanie energii cieplnej', projekt: 'Energia cieplna', zrodlo: FT, start: '2026-11-02', termin: '2027-03-18', budzet: 'do 4 mln EUR', wymagania: ['współpraca z operatorem sieci ciepłowniczej', 'ocena ryzyka instalacji'], slowa: ['magazynowanie ciepła', 'wymienniki ciepła', 'analiza ryzyka'], role: [rn('Wymiana ciepła', ['wymiana ciepła', 'wymienniki ciepła']), rn('Analiza ryzyka', ['analiza ryzyka', 'magazynowanie ciepła'])] },
  { id: 'n-ai', kod: 'KRAJ-2027-AI-02', tytul: 'Wyjaśnialna AI w diagnostyce maszyn', krotki: 'Wyjaśnialna AI w diagnostyce maszyn', projekt: 'Diagnostyka maszyn', zrodlo: 'Nabór krajowy', start: '2026-10-01', termin: '2027-02-11', budzet: 'do 3 mln PLN', wymagania: ['dane z rzeczywistych maszyn', 'otwarte wyniki'], slowa: ['wyjaśnialna AI', 'diagnostyka maszyn'], role: [rn('Uczenie maszynowe', ['uczenie maszynowe', 'wyjaśnialna AI']), rn('Diagnostyka maszyn', ['diagnostyka maszyn'])] },
  { id: 'n-proszki', kod: 'HORIZON-CL4-2027-02-31', tytul: 'Materiały proszkowe dla wytwarzania przyrostowego', krotki: 'Materiały proszkowe', projekt: 'Materiały proszkowe', zrodlo: FT, start: '2027-02-01', termin: null, budzet: 'do 5 mln EUR', wymagania: ['partner przemysłowy'], slowa: ['metalurgia proszków'], role: [rn('Metalurgia proszków', ['metalurgia proszków'])] },
  { id: 'n-biomasa', kod: 'HORIZON-CL5-2026-05-08', tytul: 'Niskoemisyjne spalanie biomasy w ciepłowniach', krotki: 'Niskoemisyjne spalanie biomasy', projekt: 'Spalanie biomasy', zrodlo: FT, start: '2026-06-01', termin: '2026-10-29', budzet: 'do 4 mln EUR', wymagania: ['pomiary emisji w działającej ciepłowni'], slowa: ['spalanie biomasy'], role: [rn('Energetyka', ['spalanie biomasy'])] },
  { id: 'n-halas', kod: 'HORIZON-MISS-2026-04-02', tytul: 'Ograniczanie hałasu transportu szynowego w miastach', krotki: 'Hałas transportu szynowego', projekt: 'Hałas w miastach', zrodlo: FT, start: '2026-05-04', termin: '2026-09-30', budzet: 'do 3 mln EUR', wymagania: ['pomiary w co najmniej 2 miastach'], slowa: ['drgania'], role: [rn('Pomiary', ['drgania'])] },
];
// „Odpowiedź” źródła w WF-07: jeden nabór jest już na liście, dwa są nowe.
export const ZE_ZRODLA = [
  nabory[0],
  { id: 'n-energia', kod: 'KRAJ-2027-EN-05', tytul: 'Prognozowanie zużycia energii w przemyśle', krotki: 'Prognozowanie zużycia energii', projekt: 'Prognozy energii', zrodlo: 'Nabór krajowy', start: '2026-12-15', termin: '2027-03-30', budzet: 'do 2 mln PLN', wymagania: ['partner przemysłowy'], slowa: ['szeregi czasowe', 'uczenie maszynowe'], role: [rn('Uczenie maszynowe', ['szeregi czasowe', 'uczenie maszynowe'])] },
  { id: 'n-rurociagi', kod: 'HORIZON-CL5-2027-04-11', tytul: 'Ograniczanie strat w sieciach ciepłowniczych', krotki: 'Straty w sieciach ciepłowniczych', projekt: 'Sieci ciepłownicze', zrodlo: FT, start: '2026-12-10', termin: '2027-06-03', budzet: 'do 5 mln EUR', wymagania: ['udział operatora sieci', 'badania materiałowe'], slowa: ['magazynowanie ciepła', 'instalacje ciśnieniowe', 'materiały zmiennofazowe'], role: [rn('Materiały zmiennofazowe', ['materiały zmiennofazowe', 'przewodnictwo cieplne']), rn('Instalacje ciśnieniowe', ['instalacje ciśnieniowe', 'magazynowanie ciepła'])] },
];

const JM = 'Jakub Mazur';
const h = (data, godz, opis, kto) => ({ data, godz, opis, kto });
const rola = (id, nazwa, krotko, slowa, etat = 0.2) => ({ id, nazwa, krotko, slowa, etat });
const zaproszenia = [];
const zap = (id, projektId, rolaId, osobaId, status, wyslano, d = {}) => { zaproszenia.push({ id, token: `t-${id}`, projektId, rolaId, osobaId, status, wyslano, wazneDo: d.wazneDo || '', zaangazowanie: d.zaangazowanie ?? '0,2 etatu, 24 mies.', dni: 14, wiadomosc: d.wiadomosc || '', powod: d.powod || '', odpowiedz: d.odp ? { data: d.odp[0], sposob: d.odp[1], tekst: d.odp[2] || '' } : null, otwarto: d.otwarto ?? 1, przypomnienia: 0, przypomniano: '' }); };
// Skład dawnych projektów: role z zapisanymi zgodami.
const ekipa = (projektId, data, ...lista) => lista.map(([nazwa, osobaId, slowa], i) => { zap(`${projektId}-${i + 1}`, projektId, `r${i + 1}`, osobaId, 'Zgoda', data, { odp: [data, 'przez konto'], wazneDo: data }); return rola(`r${i + 1}`, nazwa, nazwa, slowa); });

const UZ_AI = 'Z Piotrem Zielińskim pracowaliśmy razem w projekcie „Model pieca łukowego”. Magdalena Król publikuje o wyjaśnianiu modeli, a Tomasz Wiśniewski ma dane z czujników drgań, na których sprawdzimy metodę.';
const roleAI = () => [rola('r1', 'Kierowniczka, uczenie maszynowe', 'Uczenie maszynowe', ['uczenie maszynowe', 'wyjaśnialna AI']), rola('r2', 'Diagnostyka maszyn', 'Diagnostyka maszyn', ['diagnostyka maszyn']), rola('r3', 'Wyjaśnialność modeli', 'Wyjaśnialność modeli', ['wyjaśnialna AI']), rola('r4', 'Analiza sygnałów', 'Analiza sygnałów', ['analiza sygnałów', 'drgania'])];
const prj = (id, nazwa, temat, naborId, etap, wynik, kierownikId, d) => ({ id, nazwa, temat, naborId, naborOpis: '', budzet: '', etap, wynik, kierownikId, opiekun: JM, autorId: null, zgloszony: true, pulpit: false, lata: '', zlozono: '', zespol: { stan: 'Zatwierdzony' }, role: [], historia: [], ...d });
const pkt = (stan, punkty) => ({ stan, punkty });
const NO = { stan: 'Nie oceniano' };

const projekty = [
  prj('p-cieplo', 'Magazyny ciepła', 'Materiały zmiennofazowe w magazynach ciepła dla sieci ciepłowniczych', 'n-cieplo', 'Przygotowanie', NO, 'majewska', {
    budzet: 'do 4 mln EUR', pulpit: true, zespol: { stan: 'W trakcie kompletowania' },
    role: [rola('r1', 'Kierownictwo i wymiana ciepła', 'Wymiana ciepła', ['wymiana ciepła', 'wymienniki ciepła']), rola('r2', 'Czujniki światłowodowe', 'Czujniki', ['czujniki światłowodowe', 'monitoring']), rola('r3', 'Uczenie maszynowe', 'Uczenie maszynowe', ['uczenie maszynowe', 'szeregi czasowe']), rola('r4', 'Materiały zmiennofazowe', 'Materiały', ['materiały zmiennofazowe', 'przewodnictwo cieplne']), rola('r5', 'Analiza ryzyka', 'Analiza ryzyka', ['analiza ryzyka', 'magazynowanie ciepła', 'instalacje ciśnieniowe', 'bezpieczeństwo procesowe'])],
    historia: [h('2026-12-15', '11:20', 'Nowa wersja opisu projektu', JM), h('2026-12-14', '9:05', 'Odmowa udziału przez link', 'Ewa Jankowska'), h('2026-12-08', '13:40', 'Wysłano 2 zaproszenia', JM), h('2026-12-01', '10:15', 'Wysłano 3 zaproszenia', JM), h('2026-11-27', '12:00', 'Utworzono projekt z naboru', JM)] }),
  prj('p-lozyska', 'Diagnostyka łożysk', 'Wyjaśnialne metody uczenia maszynowego w diagnostyce łożysk tocznych', 'n-ai', 'Przygotowanie', NO, 'wilk', {
    budzet: 'do 3 mln PLN', pulpit: true, autorId: 'wilk', role: roleAI(),
    zespol: { stan: 'Czeka na decyzję', uzasadnienie: UZ_AI, zglosilId: 'wilk', zglosil: 'Agnieszka Wilk', data: '2026-12-15', szkic: { wybor: 'Zwrócony do poprawy', komentarz: 'Proszę ustalić z Piotrem Zielińskim zaangażowanie 0,2 etatu albo podzielić jego zadania.' } },
    historia: [h('2026-12-15', '10:30', 'Zgłoszono zespół do zatwierdzenia', 'Agnieszka Wilk'), h('2026-12-15', '9:48', 'Zgoda na udział przez link', 'Tomasz Wiśniewski'), h('2026-12-10', '14:10', 'Wysłano 3 zaproszenia', 'Agnieszka Wilk')] }),
  prj('p-proszki', 'Proszki tytanowe', 'Technologia wytwarzania proszków stopów tytanu do druku 3D', 'n-proszki', 'Przygotowanie', NO, 'kaminski', {
    budzet: 'do 5 mln EUR', zespol: { stan: 'Czeka na decyzję', uzasadnienie: 'Paweł Kamiński bada stal i powłoki ochronne, a Marek Kowalski zna wymagania energetyki. Zespół chcemy zatwierdzić przed otwarciem naboru.', zglosil: JM, data: '2026-12-16' },
    role: ekipa('p-proszki', '2026-12-09', ['Metalurgia proszków', 'kaminski', ['metalurgia proszków']], ['Energetyka', 'kowalski', ['spalanie biomasy']]),
    historia: [h('2026-12-16', '8:40', 'Zgłoszono zespół do zatwierdzenia', JM), h('2026-12-09', '15:05', 'Wysłano 2 zaproszenia', JM), h('2026-12-03', '9:30', 'Utworzono projekt z naboru', JM)] }),
  prj('p-biomasa', 'Kotły na biomasę', 'Ograniczenie emisji z kotłów na biomasę w ciepłowniach', 'n-biomasa', 'Ocena', { stan: 'Czeka na wynik' }, 'kowalski', { pulpit: true, zlozono: '2026-10-27', budzet: 'do 4 mln EUR', role: ekipa('p-biomasa', '2026-09-14', ['Energetyka', 'kowalski', ['spalanie biomasy']], ['Czujniki', 'dabrowski', ['monitoring']]), historia: [h('2026-10-27', '12:15', 'Złożono wniosek', JM), h('2026-09-01', '10:00', 'Utworzono projekt z naboru', JM)] }),
  prj('p-torowiska', 'Drgania torowisk', 'Ograniczenie drgań i hałasu torowisk tramwajowych', 'n-halas', 'Ocena', { stan: 'I etap pozytywny', punkty: '12,5', dalej: 'luty 2027' }, 'pawlak', { pulpit: true, zlozono: '2026-09-28', budzet: 'do 3 mln EUR', role: ekipa('p-torowiska', '2026-08-20', ['Kierownictwo i pomiary', 'pawlak', ['drgania']], ['Analiza ryzyka', 'nowak', ['analiza ryzyka']]), historia: [h('2026-12-11', '14:20', 'I etap oceny: 12,5 z 15 pkt', JM), h('2026-09-28', '11:00', 'Złożono wniosek', JM)] }),
  prj('p-zapylenie', 'Pomiar zapylenia', 'Światłowodowy pomiar zapylenia w wyrobiskach górniczych', null, 'Realizacja', pkt('Pozytywny', '14'), 'dabrowski', { naborOpis: 'Nabór z 2024 roku', lata: '2025–2028', role: ekipa('p-zapylenie', '2024-09-10', ['Kierownictwo', 'dabrowski', ['czujniki światłowodowe']], ['Analiza ryzyka', 'nowak', ['analiza ryzyka']]), historia: [h('2025-03-03', '9:00', 'Rozpoczęto realizację', JM)] }),
  prj('p-piec', 'Model pieca łukowego', 'Cyfrowy bliźniak elektrycznego pieca łukowego', null, 'Realizacja', pkt('Pozytywny', '13'), 'zielinski', { naborOpis: 'Nabór z 2023 roku', pulpit: true, lata: '2024–2027', raport: '2027-01-31', role: ekipa('p-piec', '2023-05-04', ['Kierownictwo', 'zielinski', ['diagnostyka maszyn']], ['Uczenie maszynowe', 'wilk', ['uczenie maszynowe']]), historia: [h('2024-01-02', '9:00', 'Rozpoczęto realizację', JM)] }),
  prj('p-wymienniki', 'Wymienniki gruntowe', 'Wydajność gruntowych wymienników ciepła', null, 'Zakończenie', pkt('Pozytywny', '13,5'), 'majewska', { naborOpis: 'Nabór z 2020 roku', lata: '2021–2024', role: ekipa('p-wymienniki', '2020-09-02', ['Kierownictwo', 'majewska', ['wymiana ciepła']]), historia: [h('2024-12-20', '13:00', 'Zakończono projekt', JM)] }),
  prj('p-szyny', 'Defektoskopia szyn', 'Bezkontaktowa defektoskopia szyn kolejowych', null, 'Zakończenie', pkt('Pozytywny', '12'), 'pawlak', { naborOpis: 'Nabór z 2019 roku', lata: '2020–2023', role: ekipa('p-szyny', '2019-06-12', ['Kierownictwo', 'pawlak', ['drgania']], ['Analiza sygnałów', 'wisniewski', ['analiza sygnałów']]), historia: [h('2023-12-15', '12:00', 'Zakończono projekt', JM)] }),
  prj('p-lit', 'Odzysk litu', 'Odzysk litu z wód kopalnianych metodą sorpcyjną', null, 'Odrzucenie', pkt('Negatywny', '9,5'), 'kowalski', { naborOpis: 'Nabór z 2025 roku', role: ekipa('p-lit', '2025-01-12', ['Kierownictwo', 'kowalski', ['hydrometalurgia']], ['Autorka części wniosku', 'nowak', ['pisanie wniosków']]), historia: [h('2025-06-20', '10:45', 'Wniosek odrzucony, 9,5 z 15 pkt', JM)] }),
  // Propozycja naukowczyni przed zgłoszeniem: biuro jej jeszcze nie widzi.
  prj('p-przekladnie', 'Diagnostyka przekładni', 'Wyjaśnialne metody uczenia maszynowego w diagnostyce przekładni', 'n-ai', 'Przygotowanie', NO, 'wilk', { budzet: 'do 3 mln PLN', autorId: 'wilk', zgloszony: false, role: roleAI(), zespol: { stan: 'W trakcie kompletowania', uzasadnienie: UZ_AI }, historia: [h('2026-12-10', '14:10', 'Wysłano 3 zaproszenia', 'Agnieszka Wilk'), h('2026-12-10', '13:50', 'Utworzono propozycję zespołu', 'Agnieszka Wilk')] }),
];

const K = '2026-12-15'; const D22 = '2026-12-22';
zap('z1', 'p-cieplo', 'r1', 'majewska', 'Zgoda', '2026-12-01', { wazneDo: K, odp: ['2026-12-02', 'przez konto'] });
zap('z2', 'p-cieplo', 'r2', 'dabrowski', 'Zgoda', '2026-12-01', { wazneDo: K, odp: ['2026-12-04', 'przez link'] });
zap('z3', 'p-cieplo', 'r3', 'wilk', 'Zgoda', '2026-12-01', { wazneDo: K, odp: ['2026-12-03', 'przez konto'] });
zap('z4', 'p-cieplo', 'r4', 'kaminski', 'Brak odpowiedzi', '2026-12-08', { wazneDo: D22, zaangazowanie: '0,2 etatu przez 24 miesiące', powod: 'Znaleźliśmy 3 Pana publikacje o materiałach, które magazynują ciepło podczas topnienia (źródło: BaDAP).' });
zap('z5', 'p-cieplo', 'r5', 'jankowska', 'Odmowa', '2026-12-08', { wazneDo: D22, odp: ['2026-12-14', 'przez link', 'brak czasu'] });
zap('z6', 'p-cieplo', 'r5', 'nowak', 'Szkic', '', { otwarto: 0, wiadomosc: 'Dzień dobry Pani Doktor,\n\nprzygotowujemy wniosek „Materiały zmiennofazowe w magazynach ciepła dla sieci ciepłowniczych”. Szukamy osoby, która poprowadzi analizę ryzyka. Pani publikacje o zbiornikach gorącej wody są bardzo blisko tego tematu.\n\nCzy chce Pani dołączyć do zespołu?\n\nJakub Mazur, biuro projektów' });
for (const [p, w, t] of [['p-lozyska', 'a', 'Zgoda'], ['p-przekladnie', 'b', 'Brak odpowiedzi']]) {
  zap(`${w}1`, p, 'r1', 'wilk', 'Zgoda', '2026-12-10', { wazneDo: '2026-12-24', zaangazowanie: '0,2 etatu', odp: ['2026-12-10', 'autorka zespołu'] });
  zap(`${w}2`, p, 'r2', 'zielinski', 'Zgoda', '2026-12-10', { wazneDo: '2026-12-24', zaangazowanie: '0,1 etatu', odp: ['2026-12-12', 'przez link'] });
  zap(`${w}3`, p, 'r3', 'krol', 'Zgoda', '2026-12-10', { wazneDo: '2026-12-24', zaangazowanie: '0,3 etatu', odp: ['2026-12-11', 'przez konto'] });
  zap(`${w}4`, p, 'r4', 'wisniewski', t, '2026-12-10', { wazneDo: '2026-12-24', zaangazowanie: '', odp: t === 'Zgoda' ? ['2026-12-15', 'przez link'] : null });
}

const dok = (id, typ, nazwa, projektId, rodzaj, autor, data, objetosc, tresc, d = {}) => ({ id, typ, nazwa, projektId, rodzaj, autor, data, objetosc, tresc, wersja: 'wersja 1', oryginalId: null, czesci: [], ...d });
const CW = 'Część wniosku';
const dokumenty = [
  dok('d1', 'DOCX', 'Analiza ryzyka, rozdział 3.2', 'p-wymienniki', CW, 'Anna Majewska', '2021-04-12', '9 stron', 'Główne źródła ryzyka to nieszczelność rur i zamarzanie gruntu. Dla zbiorników trzeba dodać…', { czesci: ['Metoda oceny ryzyka', 'Tabela ryzyk technicznych', 'Dane o partnerach'] }),
  dok('d2', 'XLSX', 'Rejestr ryzyk projektu', 'p-zapylenie', CW, 'Katarzyna Nowak', '2025-06-18', '2 arkusze', 'Tabela 24 ryzyk z oceną skutków, właścicielem i planem działania.', { czesci: ['Tabela ryzyk', 'Skala oceny'] }),
  dok('d3', 'DOCX', 'Opis innowacji, część B', 'p-lit', CW, 'Katarzyna Nowak', '2025-02-03', '14 stron', 'Instalacja do odzysku litu z wód kopalnianych: pompy, kolumny sorpcyjne i zbiorniki.', { czesci: ['Stan wiedzy', 'Opis innowacji'] }),
  dok('d4', 'PDF', 'Recenzja wniosku', 'p-lit', 'Recenzja', JM, '2025-06-20', '4 strony', 'Recenzenci wskazali zbyt ogólną analizę ryzyka i brak partnera przemysłowego.'),
  dok('d5', 'XLSX', 'Budżet', 'p-lit', 'Budżet', JM, '2025-01-28', '3 arkusze', 'Koszty osobowe, aparatura, podróże i koszty pośrednie w podziale na lata.'),
  dok('d6', 'DOCX', 'Harmonogram zadań', 'p-lit', CW, JM, '2025-01-30', '3 strony', 'Siedem zadań w trzech latach, kamienie milowe i osoby odpowiedzialne.'),
  dok('d7', 'DOCX', 'Streszczenie wniosku', 'p-lit', CW, 'Marek Kowalski', '2025-02-02', '1 strona', 'Odzysk litu z solanek kopalnianych metodą sorpcyjną w skali pilotażowej.'),
  dok('d8', 'PDF', 'List intencyjny partnera', 'p-lit', CW, JM, '2025-01-25', '1 strona', 'Deklaracja udostępnienia miejsca na instalację pilotażową.'),
  dok('d9', 'DOCX', 'Plan zarządzania danymi', 'p-lit', CW, 'Katarzyna Nowak', '2025-02-01', '5 stron', 'Zasady przechowywania i udostępniania wyników pomiarów.'),
  dok('d10', 'DOCX', 'Plan badań cieplnych', 'p-wymienniki', CW, 'Anna Majewska', '2021-03-30', '12 stron', 'Program pomiarów temperatury i przewodności cieplnej próbek.'),
  dok('d11', 'PDF', 'Raport końcowy', 'p-wymienniki', 'Raport', 'Anna Majewska', '2024-12-12', '48 stron', 'Wyniki pomiarów wymienników i zalecenia dla operatora.'),
  dok('d12', 'PDF', 'Raport roczny 2025', 'p-piec', 'Raport', 'Piotr Zieliński', '2026-01-28', '31 stron', 'Postęp prac nad cyfrowym bliźniakiem pieca łukowego.'),
  dok('d13', 'DOCX', 'Opis projektu', 'p-cieplo', CW, JM, '2026-12-15', '8 stron', 'Materiały zmiennofazowe w magazynach ciepła dla sieci ciepłowniczych.', { wersja: 'wersja 2' }),
  dok('d14', 'DOCX', 'Plan badań cieplnych', 'p-cieplo', CW, 'Anna Majewska', '2026-12-11', '12 stron', 'Program pomiarów temperatury i przewodności cieplnej próbek.', { oryginalId: 'd10' }),
  dok('d15', 'XLSX', 'Budżet', 'p-cieplo', 'Budżet', JM, '2026-12-09', '3 arkusze', 'Koszty osobowe, aparatura, podróże i koszty pośrednie w podziale na lata.', { oryginalId: 'd5', wersja: 'wersja robocza' }),
  dok('d16', 'DOCX', 'Opis metody', 'p-lozyska', CW, 'Agnieszka Wilk', '2026-12-14', '6 stron', 'Model wykrywa uszkodzenie łożyska i wskazuje, które pasmo drgań o tym świadczy.'),
  dok('d17', 'XLSX', 'Wstępny budżet', 'p-lozyska', 'Budżet', 'Agnieszka Wilk', '2026-12-14', '1 arkusz', 'Wynagrodzenia, serwer obliczeniowy i czujniki.'),
];

export const stanPoczatkowy = () => structuredClone({ licznik: 100, osoby, nabory, projekty, zaproszenia, dokumenty });
