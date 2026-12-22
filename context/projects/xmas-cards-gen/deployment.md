# Wdrożenie

project_id: xmas-cards-gen
status: ready

## Vercel

- Projekt: faustyna77s-projects/xmas-cards-gen
- Środowisko: Production
- Adres: https://xmas-cards-gen.vercel.app
- Identyfikator wdrożenia: dpl_Ww9ezkDa2yxUmVxHgjxRPKpqGjsi
- Źródło: lokalna kopia robocza gałęzi master, wraz z niezatwierdzonymi plikami.
- TOGETHER_API_KEY skonfigurowano jako sekret w Production i Preview.

- FAL_KEY skonfigurowano jako sekret w Production. FLUX.2 Klein 4B generuje ilustracje z opisu dziedziny.

## Weryfikacja

Vercel zwrócił status READY. Produkcyjne wywołanie POST /api/card dla księgowości zwróciło HTTP 200, życzenia po polsku i ilustrację PNG z fal.ai (1280 × 640). Pięć testów lokalnych zaliczonych. Eksport i schowek w przeglądarce nie były ponownie testowane.
