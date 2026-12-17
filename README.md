# Biuro projektów

Aplikacja, która prowadzi biuro projektów od naboru do zatwierdzonego zespołu. Powstała z pliku `wymagania.md`. Wszystkie osoby, projekty i konta są fikcyjne.

## Uruchomienie

Potrzebny jest Node.js 20.9 lub nowszy.

```bash
npm install
npm run dev
```

Potem otwórz http://localhost:3000.

| Polecenie | Co robi |
|---|---|
| `npm run dev` | Uruchamia aplikację |
| `npm test` | Sprawdza reguły (15 testów) |
| `npm run reset` | Przywraca dane startowe i wylogowuje wszystkich |

## Konta

Hasło do każdego konta: `admin123`

| Osoba | Rola | E-mail |
|---|---|---|
| Jakub Mazur | Pracownik biura | jakub.mazur@biuro.example |
| Zofia Lis | Pracowniczka biura | zofia.lis@biuro.example |
| Barbara Wieczorek | Koordynatorka biura | barbara.wieczorek@biuro.example |
| Agnieszka Wilk | Naukowczyni | agnieszka.wilk@biuro.example |
| Anna Majewska | Naukowczyni | anna.majewska@biuro.example |
| Michał Dąbrowski | Naukowiec | michal.dabrowski@biuro.example |
| Paweł Kamiński | Naukowiec | pawel.kaminski@biuro.example |
| Katarzyna Nowak | Naukowczyni | katarzyna.nowak@biuro.example |
| Piotr Zieliński | Naukowiec | piotr.zielinski@biuro.example |
| Marek Kowalski | Naukowiec | marek.kowalski@biuro.example |
| Ewa Jankowska | Naukowczyni | ewa.jankowska@biuro.example |
| Magdalena Król | Naukowczyni | magdalena.krol@biuro.example |
| Tomasz Wiśniewski | Naukowiec | tomasz.wisniewski@biuro.example |
| Joanna Pawlak | Naukowczyni | joanna.pawlak@biuro.example |

## Jak sprawdzić główny proces

Otwórz dwa okna: zwykłe i prywatne. Dzięki temu pracownik biura i naukowiec są zalogowani jednocześnie.

1. **Jakub Mazur:** Projekty → Magazyny ciepła → Dobór zespołu. Kliknij „4 z 4 słów kluczowych”, żeby zobaczyć uzasadnienie, a potem „Wybierz” i „Wyślij zaproszenie”.
2. **Katarzyna Nowak:** Zaproszenia → Odpowiedz → „Tak, zgadzam się”.
3. **Jakub Mazur:** Zaproszenia w projekcie. Przy Pawle Kamińskim kliknij „Przypomnij”, a potem „Skopiuj link”. Otwórz link w prywatnym oknie i wyślij zgodę bez logowania.
4. **Jakub Mazur:** Przegląd → Przekaż do zatwierdzenia.
5. **Barbara Wieczorek:** Do zatwierdzenia → Magazyny ciepła → Zatwierdź zespół.
6. **Jakub Mazur:** Projekty. Przeciągnij kartę „Magazyny ciepła” do kolumny „Ocena”.

Propozycję zespołu od naukowca pokazuje konto **Agnieszki Wilk**: Moje zespoły → Diagnostyka przekładni. Wyszukiwanie w dokumentach sprawdź frazą „ryzyko zbiornik”.

## Ekrany

#### Logowanie

![Logowanie](docs/ekrany/01-logowanie.png)

### Pracownik biura

#### Pulpit

![Pulpit](docs/ekrany/02-pulpit.png)

#### Nabory

![Nabory](docs/ekrany/03-nabory.png)

#### Dobór zespołu

![Dobór zespołu](docs/ekrany/04-dobor-zespolu.png)

#### Zaproszenia

![Zaproszenia](docs/ekrany/05-zaproszenia.png)

#### Projekty

![Projekty](docs/ekrany/06-projekty.png)

#### Karta projektu

![Karta projektu](docs/ekrany/07-karta-projektu.png)

#### Dokumenty

![Dokumenty](docs/ekrany/08-dokumenty.png)

#### Profil naukowca

![Profil naukowca](docs/ekrany/09-profil-naukowca.png)

### Koordynatorka

#### Zatwierdzanie zespołu

![Zatwierdzanie zespołu](docs/ekrany/10-zatwierdzanie.png)

### Naukowiec

#### Mój profil

![Mój profil](docs/ekrany/11-moj-profil.png)

#### Propozycja zespołu

![Propozycja zespołu](docs/ekrany/12-propozycja-zespolu.png)

### Osoba zaproszona

#### Odpowiedź przez link, bez konta

![Odpowiedź przez link, bez konta](docs/ekrany/13-odpowiedz-z-linku.png)

## Co jest uproszczone

- Aplikacja nie łączy się z BaDAP, ORCID ani portalami z naborami. Te dane są zapisane w `lib/dane.js`.
- E-maile nie są wysyłane. Zaproszenie pojawia się na koncie naukowca, a link kopiuje pracownik biura.
- Dane są w pliku `data/baza.json`, a dodane dokumenty w `data/pliki`. To wystarczy dla jednego serwera, ale nie dla dużego wdrożenia.
- Nie ma rejestracji ani zmiany hasła.

## Pliki

| Plik | Co zawiera |
|---|---|
| `wymagania.md` | Pełny zestaw wymagań |
| `polecenia.md` | Narzędzie i użyte polecenia |
| `ocena-prototypu.md` | Zgodność z wymaganiami i propozycja poprawki |
| `lib/logika.js` | Reguły i uprawnienia |
| `lib/serwer.js` | Konta, sesje, zapis danych i plików |
| `lib/dane.js` | Dane startowe |
| `app/`, `components/` | Ekrany i API |
| `tests/` | Testy reguł |
| `docs/ekrany/` | Zrzuty ekranów |
