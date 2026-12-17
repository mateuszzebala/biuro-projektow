# Ocena prototypu

## Zgodność z wymaganiami

Prototyp w większości zgadza się z wymaganiami. Na 31 wymagań funkcjonalnych 28 działa, a 3 tylko częściowo:

- WF-07: nabory się „pobierają”, ale tak naprawdę są wpisane na sztywno w aplikacji, nie ma połączenia z żadnym portalem
- WF-16: zaproszenie pojawia się na koncie naukowca, ale mail nie wychodzi i link trzeba wysłać samemu
- WF-21: przypomnienie zapisuje się w historii, ale nikt go nie dostaje

Reszta działa, można przejść cały proces od wyboru naboru do zatwierdzenia zespołu przez koordynatorkę. Reguły biznesowe też są zrobione, np. nie da się zgłosić zespołu, jeśli ktoś jeszcze nie odpowiedział.

Testy napisał i odpalił model (15, wszystkie przechodzą), porównał też ekrany z makietami. Wydajności i użyteczności nikt nie sprawdzał.

## Propozycja poprawki

Do poprawy jest WF-16. Teraz po wysłaniu zaproszenia od razu jest status „Brak odpowiedzi” i nie wiadomo, czy ktoś nie odpisał, czy w ogóle nic nie dostał, bo np. był zły adres.

Dopisalibyśmy do wymagania:

> System wysyła zaproszenie mailem. Jeśli mail nie dojdzie, zaproszenie ma status „Niedostarczone” i pracownik biura widzi to na pulpicie.

## Wnioski

Pierwsza wersja nam się nie spodobała. Niby wszystko było zgodne z wymaganiami i testy przechodziły, ale wyglądało to zupełnie inaczej niż nasze makiety i nie było logowania, tylko przełącznik ról. Trzeba było robić drugi raz.

Trochę sami byliśmy sobie winni, bo w wymaganiach nie było napisane, że ma wyglądać jak na makietach, a przełącznik zamiast logowania był tam wprost dozwolony. Dla nas to było oczywiste, dla modelu nie.

Za to rzeczy opisane konkretnie wyszły od razu dobrze, np. kto może zatwierdzić zespół albo kiedy można zmienić etap projektu.

Następnym razem od razu wpisalibyśmy do wymagań logowanie i wygląd, i najpierw poprosilibyśmy o jeden ekran, żeby zobaczyć, czy idzie w dobrą stronę.
