# implementation-plan

project_id: xmas-cards-gen
status: recorded

## Faza 1 — serwer i API
Zależność: Node.js 22 i kontrakt Together AI. Pliki: package.json, server.js, .env.example. Kryterium: walidacja wejścia i odpowiedź dla obu wariantów. Test: npm test.

## Faza 2 — kartka i eksport
Zależność: /api/card. Pliki: public/index.html, public/style.css, public/app.js. Kryterium: formularz, PNG z polskim tekstem i akcje kopiowania oraz pobrania. Test: składnia JavaScript i sprawdzenie przepływu w kodzie.
