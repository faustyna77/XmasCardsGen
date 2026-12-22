# verification

project_id: xmas-cards-gen
status: local-partial

## Wyniki
npm test: 4 testy zaliczone. Formularz, walidacja, brak klucza, tryb z FLUX i bez FLUX, błąd API i ponowienie.
node --check server.js oraz node --check public/app.js: zaliczone.
git diff --check: zaliczone.

## Otwarte sprawdzenia
Rzeczywiste Together AI i FLUX.2 wymagają klucza i opcjonalnego endpointu. Kopiowanie obrazu i render Canvas nie były testowane w przeglądarce.
