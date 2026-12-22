# workflow-input

project_id: xmas-cards-gen
status: recorded

## Source
Guided interview. No inspiration URL supplied.

## Product and user
Osoby, które obecnie korzystają z czatu, aby przygotować spersonalizowaną kartkę na Boże Narodzenie.

## MVP
Bez konta. Odbiorca i dziedzina jako dane wejściowe. Polskie życzenia i motywy związane z dziedziną. Kopiowanie obrazu i pobranie PNG.

## Design
Jeden responsywny ekran z formularzem i podglądem. Estetyka drukowanej kartki świątecznej. Stany oczekiwania, sukcesu, błędu i braku uprawnień do schowka.

## Technical foundation
Node.js 22, HTML/CSS/JavaScript, Canvas, Together AI. Skrypt testowy Node.js. Praca lokalna, bez CI, hostingu i bazy danych.

## Autopilot scope
scope: through-verify

## Execution authorization
bootstrap: yes
implementation: yes
auto_deploy: no

## Open questions and constraints
Klucz użytkownika potrzebny do testu rzeczywistego API. FLUX.2 wymaga skonfigurowanego endpointu. Publikacja poza zakresem.
