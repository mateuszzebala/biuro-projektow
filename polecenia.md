# Narzędzie i użyte polecenia

**Narzędzie:** Claude (Anthropic), model Claude Opus 5.5

## Kontekst

W tej samej rozmowie model miał wcześniej treść zadania (PDF) i pomagał przy makietach, user flow i przypadku użycia. Wymagania powstały na podstawie PDF-a i makiet.

## Użyte polecenia

1. Przygotuj zadanie dodatkowe z PDFa.
2. Zrób prototyp w Next.js i zapisz go na pulpicie

## Co zrobił model

1. Odczytał opis zadania dodatkowego z PDF-a.
2. Napisał `wymagania.md`.
3. Na podstawie `wymagania.md` zbudował prototyp w Next.js.
4. Napisał i uruchomił testy, a potem przeszedł główną ścieżkę w przeglądarce.
5. Przygotował szkic oceny w `ocena-prototypu.md`.

Wymagania i prototyp powstały w jednej rozmowie. Model znał więc także makiety, nie tylko plik MD.
