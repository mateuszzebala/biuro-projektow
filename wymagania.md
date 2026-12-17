# Wymagania: aplikacja dla biura projektów AGH

Wszystkie osoby, projekty, nabory i wyniki w tym pliku są fikcyjne.

## 1. Problem i cel

Biuro projektów musi przed terminem naboru znaleźć odpowiednich naukowców, zebrać ich zgody i przygotować dokumentację. Informacje są dziś rozproszone: ogłoszenia są w portalach z naborami, publikacje w BaDAP i ORCID, a dokumenty w starych projektach.

Aplikacja ma prowadzić biuro od ogłoszenia do zatwierdzonego zespołu i przechowywać dokumentację projektów tak, aby dało się jej użyć ponownie.

## 2. Zakres

**W zakresie:** profile naukowców, nabory, dobór zespołu, zaproszenia, zatwierdzanie zespołów, tablica i karty projektów, dokumenty.

**Poza zakresem:** składanie wniosków w portalach zewnętrznych, rozliczanie budżetu, umowy i płace, edycja treści dokumentów w aplikacji.

## 3. Użytkownicy

| Rola | Co robi |
|---|---|
| Pracownik biura | Przegląda nabory, dobiera naukowców, wysyła zaproszenia, prowadzi dokumentację |
| Koordynator | Nadzoruje projekty, zatwierdza lub zwraca zespoły |
| Naukowiec | Uzupełnia własny profil, odpowiada na zaproszenia, może zaproponować zespół |
| Osoba zaproszona | Odpowiada przez bezpieczny link, bez konta |

## 4. Pojęcia i statusy

Trzy statusy są niezależne. Aplikacja nigdy nie pokazuje ich jako jednego pola.

| Pojęcie | Czego dotyczy | Wartości |
|---|---|---|
| **Status naboru** | Ogłoszenia o konkursie | Zapowiedziany, Otwarty, Zamknięty |
| **Wynik oceny** | Złożonego wniosku | Nie oceniano, Czeka na wynik, Pozytywny, Negatywny (z punktami) |
| **Etap projektu** | Pracy nad projektem | Przygotowanie, Ocena, Realizacja, Zakończenie, Odrzucenie |

Pozostałe statusy:

- **Zaproszenie:** Szkic, Brak odpowiedzi, Zgoda, Odmowa, Pytanie, Link wygasł
- **Zespół:** W trakcie kompletowania, Czeka na decyzję, Zatwierdzony, Zwrócony do poprawy, Odrzucony

**Dozwolone zmiany etapu projektu:**

| Z etapu | Na etap | Warunek |
|---|---|---|
| Przygotowanie | Ocena | Zespół jest zatwierdzony, a nabór otwarty |
| Ocena | Realizacja | Wynik oceny jest pozytywny |
| Ocena | Odrzucenie | Wynik oceny jest negatywny |
| Realizacja | Zakończenie | Brak |

## 5. Wymagania funkcjonalne

Priorytety: **M** = musi być, **S** = powinno być, **C** = może być.

### 5.1 Profile naukowców

| ID | Wymaganie | Kryterium akceptacji | Pr. |
|---|---|---|---|
| WF-01 | System pokazuje profil naukowca: publikacje, słowa kluczowe, udział w projektach, kompetencje i dostępność. | Na profilu widać wszystkie pięć grup informacji. | M |
| WF-02 | Przy każdej informacji o osobie widać jej źródło. | Każda publikacja i każdy udział w projekcie mają źródło (np. BaDAP, ORCID, umowa). | M |
| WF-03 | Udział w projekcie ma stan: potwierdzony lub niepotwierdzony. | Udział potwierdzony wskazuje dokument. Niepotwierdzony ma widoczne oznaczenie. | M |
| WF-04 | Naukowiec edytuje kompetencje, doświadczenie, zainteresowania i dostępność we własnym profilu. | Po zapisaniu zmiany widzi je biuro. Naukowiec nie może edytować cudzego profilu. | M |
| WF-05 | Naukowiec może wyłączyć publikację z doboru. | Wyłączona publikacja nie wpływa na dopasowanie. | S |
| WF-06 | Gdy źródło nie zawiera danych, system pokazuje „brak danych w źródłach”. | Nigdzie nie pojawia się komunikat o braku kompetencji. | M |

### 5.2 Nabory

| ID | Wymaganie | Kryterium akceptacji | Pr. |
|---|---|---|---|
| WF-07 | System pobiera ogłoszenia z zewnętrznego źródła. | Po pobraniu nowe nabory są na liście. Ten sam nabór nie pojawia się dwa razy. | M |
| WF-08 | Pracownik przegląda nabory, wyszukuje je i filtruje po statusie. | Lista zawiera tylko nabory zgodne z frazą i wybranym statusem. | M |
| WF-09 | Szczegóły naboru pokazują termin, wymagania, słowa kluczowe i źródło. | Widać wszystkie cztery informacje. | M |
| WF-10 | Pracownik wybiera nabór i tworzy z niego projekt. | Powstaje projekt na etapie „Przygotowanie”. Status naboru się nie zmienia. Dla zamkniętego naboru nie da się utworzyć projektu. | M |

### 5.3 Dobór zespołu

| ID | Wymaganie | Kryterium akceptacji | Pr. |
|---|---|---|---|
| WF-11 | Projekt ma role, a każda rola ma słowa kluczowe, które można zmienić. | Zmiana słów od razu przelicza listę kandydatów. | M |
| WF-12 | System dopasowuje osoby na podstawie słów kluczowych z publikacji i wcześniejszych projektów. | Kandydaci są uporządkowani od największej liczby zgodnych słów. Słowa wpisane tylko w profilu nie podnoszą wyniku. | M |
| WF-13 | System wyjaśnia każdą propozycję. | Przy kandydacie widać zgodne słowa oraz publikacje i projekty ze źródłami, z których wynikają. | M |
| WF-14 | Kandydata wybiera człowiek. | System sam nikogo nie dodaje ani nie zaprasza. | M |
| WF-15 | Przy kandydacie widać dostępność. | Gdy osoba jej nie podała, widać „nie podano”. | S |

### 5.4 Współpraca i zaproszenia

| ID | Wymaganie | Kryterium akceptacji | Pr. |
|---|---|---|---|
| WF-16 | Pracownik lub naukowiec wysyła zaproszenie z rolą, zaangażowaniem, wiadomością i ważnością linku. | Zaproszenie dostaje status „Brak odpowiedzi” i datę ważności. | M |
| WF-17 | Osoba zaproszona odpowiada przez link bez konta: zgoda, odmowa lub pytanie. | Strona z linku nie wymaga logowania i pokazuje rolę, zaangażowanie, projekt i termin. Żadna odpowiedź nie jest zaznaczona z góry. | M |
| WF-18 | System zapisuje odpowiedź z datą i sposobem udzielenia. | Odpowiedź widać na liście zaproszeń i w historii projektu. | M |
| WF-19 | Odpowiedź można zmienić, dopóki link jest ważny. | Po zmianie ze zgody na odmowę rola znów jest wolna. | S |
| WF-20 | Wygasły link nie przyjmuje odpowiedzi. | Osoba widzi informację, że link wygasł. Rola jest wolna. | M |
| WF-21 | Zapraszający może wysłać przypomnienie. | Przypomnienie jest zapisane w historii projektu. Nie zmienia statusu odpowiedzi. | S |
| WF-22 | Naukowiec proponuje własny zespół do naboru i zgłasza go z uzasadnieniem. | Bez uzasadnienia nie da się zgłosić zespołu. | M |
| WF-23 | Koordynator zatwierdza zespół, zwraca go do poprawy lub odrzuca. | Przy zwrocie i odrzuceniu komentarz jest wymagany. Decyzję widzi autor zgłoszenia. | M |

### 5.5 Projekty i dokumentacja

| ID | Wymaganie | Kryterium akceptacji | Pr. |
|---|---|---|---|
| WF-24 | Tablica kanban ma pięć kolumn zgodnych z etapami projektu. | Każdy projekt jest w dokładnie jednej kolumnie. Na karcie osobno widać status naboru i wynik oceny. | M |
| WF-25 | Pracownik zmienia etap projektu i zapisuje wynik oceny. | System pozwala tylko na zmiany z tabeli w rozdziale 4, a przy zablokowanej podaje powód. | M |
| WF-26 | Karta projektu pokazuje trzy statusy, zespół, dokumenty i historię. | Historia zawiera datę, zdarzenie i osobę, od najnowszych. | M |
| WF-27 | Pracownik wyszukuje dokumenty po nazwie, treści i projekcie. | Wynik pokazuje projekt i wynik oceny jego wniosku. Wyszukiwanie uwzględnia odmianę: fraza „ryzyko zbiornik” znajduje tekst ze słowami „ryzyka” i „zbiorników”. | M |
| WF-28 | Pracownik używa dokumentu ponownie, kopiując go do innego projektu. | Kopia zachowuje odnośnik do oryginału. Oryginał się nie zmienia. | M |
| WF-29 | Pracownik i naukowiec dodają plik (DOCX, XLSX, PDF do 15 MB) i mogą go pobrać. | Pobrany plik jest taki sam jak dodany. Osoba bez dostępu do projektu nie może go pobrać. | S |

### 5.6 Konta

| ID | Wymaganie | Kryterium akceptacji | Pr. |
|---|---|---|---|
| WF-30 | Użytkownik loguje się adresem e-mail i hasłem. Po zalogowaniu widzi ekrany swojej roli. | Bez logowania dostępna jest tylko strona logowania i strona z osobistego linku. | M |
| WF-31 | Naukowiec z kontem może odpowiedzieć na zaproszenie po zalogowaniu. | Odpowiedź ma zapisany sposób „przez konto”. Nie da się odpowiedzieć za inną osobę. | M |

## 6. Reguły biznesowe

| ID | Reguła |
|---|---|
| RB-1 | Brak odpowiedzi nie oznacza zgody. |
| RB-2 | Brak danych nie oznacza braku kompetencji. |
| RB-3 | Zespół można przekazać do zatwierdzenia dopiero wtedy, gdy każda rola ma osobę z zapisaną zgodą. |
| RB-4 | Zespół zatwierdza tylko koordynator. |
| RB-5 | Jedna osoba może mieć w projekcie tylko jedną rolę. |
| RB-6 | Rola może mieć naraz tylko jedno aktywne zaproszenie. |
| RB-7 | Zmiana składu zatwierdzonego zespołu cofa zatwierdzenie. |

## 7. Wymagania niefunkcjonalne

| ID | Wymaganie | Jak sprawdzić |
|---|---|---|
| WN-1 | **Bezpieczeństwo linku:** link zawiera losowy identyfikator (co najmniej 128 bitów), wygasa i daje dostęp tylko do jednego zaproszenia. | Przegląd kodu i próba otwarcia cudzego zaproszenia |
| WN-2 | **Uprawnienia:** każda rola widzi i wykonuje tylko swoje działania. | Test działań z rozdziału 3 dla każdej roli |
| WN-3 | **Wydajność:** lista kandydatów pojawia się w mniej niż 2 s przy 2000 profili. | Pomiar na danych testowych |
| WN-4 | **Dostępność:** główne ścieżki da się przejść samą klawiaturą, a kontrast tekstu wynosi co najmniej 4,5:1 (WCAG 2.1 AA). | Test klawiaturą i narzędziem do kontrastu |
| WN-5 | **Prywatność:** osoba może sprawdzić, jakie dane o niej są w systemie i skąd pochodzą. | Przegląd profilu |
| WN-6 | **Użyteczność:** nowy pracownik wysyła pierwsze zaproszenie w mniej niż 5 minut, bez pomocy. | Test z 3 osobami |
| WN-7 | **Trwałość:** zapisane dane pozostają po zamknięciu i ponownym otwarciu aplikacji. | Zapis, zamknięcie, ponowne otwarcie |

## 8. Sytuacje wyjątkowe

| ID | Sytuacja | Zachowanie systemu |
|---|---|---|
| SW-1 | Nikt nie pasuje do słów kluczowych | Komunikat i propozycja zmiany słów |
| SW-2 | Profil ma za mało danych | Oznaczenie „brak danych w źródłach” i możliwość poproszenia o uzupełnienie |
| SW-3 | Osoba odmawia | Rola znów jest wolna, wpis w historii |
| SW-4 | Link wygasł bez odpowiedzi | Status „Link wygasł”, brak zgody, rola wolna |
| SW-5 | Nabór zamknął się przed złożeniem wniosku | Blokada przejścia do etapu „Ocena” z podaniem powodu |
| SW-6 | Źródło danych nie działa | Ostatnio pobrane dane wraz z datą pobrania |

## 9. Dane testowe (fikcyjne)

**Naukowcy**

| Osoba | Najważniejsze słowa kluczowe z publikacji i projektów | Dostępność |
|---|---|---|
| dr hab. inż. Anna Majewska | wymiana ciepła, wymienniki ciepła, magazynowanie ciepła | 0,2 etatu |
| dr inż. Michał Dąbrowski | czujniki światłowodowe, monitoring, zapylenie | 0,3 etatu |
| dr Agnieszka Wilk | uczenie maszynowe, wyjaśnialna AI, szeregi czasowe | 0,4 etatu |
| dr inż. Katarzyna Nowak | analiza ryzyka, magazynowanie ciepła, instalacje ciśnieniowe, bezpieczeństwo procesowe, drgania | 0,3 etatu |
| dr hab. inż. Piotr Zieliński | analiza ryzyka, instalacje ciśnieniowe, bezpieczeństwo procesowe, diagnostyka maszyn | 0,1 etatu |
| dr Marek Kowalski | magazynowanie ciepła, spalanie biomasy, hydrometalurgia | nie podano |
| dr inż. Paweł Kamiński | materiały zmiennofazowe, przewodnictwo cieplne | nie podano |
| dr Ewa Jankowska | analiza ryzyka | nie podano |
| dr inż. Magdalena Król | wyjaśnialna AI | 0,3 etatu |
| dr inż. Tomasz Wiśniewski | analiza sygnałów, drgania | nie podano |
| dr Joanna Pawlak | drgania, analiza sygnałów | 0,2 etatu |

**Nabory:** po co najmniej jednym o statusie Zapowiedziany, Otwarty i Zamknięty.

**Projekty:** co najmniej jeden w każdym z pięciu etapów. Projekt „Magazyny ciepła” na etapie „Przygotowanie” ma pięć ról, w tym trzy ze zgodą, jedną bez odpowiedzi i jedną wolną.

**Konta:** pracownik biura, koordynatorka i każdy naukowiec z listy.

## 10. Zakres prototypu

Prototyp ma pokazać wymagania WF-01–WF-31 oraz reguły RB-1–RB-7 na danych z rozdziału 9. Wygląd ekranów ma być taki jak na makietach z rozdziału 12. Technologia: Next.js (App Router) i React. Dane i sesje są zapisywane na serwerze, w pliku. Uprawnienia sprawdza serwer.

Wolno zasymulować:

- pobieranie naborów oraz danych z BaDAP i ORCID: danymi zapisanymi w aplikacji,
- wysyłkę e-maili: zaproszenie pojawia się na koncie naukowca, a pracownik może skopiować osobisty link.

Prototyp nie musi spełniać WN-3, WN-6 ani SW-6.

## 11. Założenia do potwierdzenia z biurem

1. Zespół można zgłosić dopiero po zgodzie wszystkich osób (RB-3).
2. Reguły RB-5, RB-6 i RB-7 odpowiadają temu, jak pracuje biuro.
3. Link jest domyślnie ważny 14 dni.
4. Odrzucenie zespołu nie zmienia etapu projektu. Etap „Odrzucenie” dotyczy wniosku.
5. Nie sprawdzono, czy BaDAP i portale z naborami udostępniają dane automatycznie.

## 12. Powiązanie z makietami

| Makieta | Wymagania |
|---|---|
| 01 Pulpit biura | WF-21, WF-24 |
| 02 Nabory | WF-07, WF-08, WF-10 |
| 03 Dobór zespołu | WF-11–WF-15, RB-2, RB-3 |
| 04 Profil naukowca | WF-01, WF-02, WF-03, WF-06 |
| 05 Zaproszenia | WF-16, WF-18, WF-21, RB-1 |
| 06 Projekty, kanban | WF-24 |
| 07 Karta projektu | WF-25, WF-26 |
| 08 Dokumenty | WF-27, WF-28 |
| 09 Zatwierdzanie zespołu | WF-23, RB-4 |
| 10 Mój profil | WF-04, WF-05 |
| 11 Propozycja zespołu | WF-22, RB-3 |
| 12 Odpowiedź z linku | WF-17, WF-19 |

Logowanie (WF-30), szczegóły naboru (WF-09), lista naukowców, lista zgłoszeń i komunikat o wygasłym linku (WF-20) nie mają osobnej makiety.
