# XmasCardsGen
xmas carts with wishes generator

## Uruchomienie lokalne

Wymaga Node.js 22.9 lub nowszego.

1. Skopiuj `.env.example` do `.env` i ustaw `TOGETHER_API_KEY`.
2. Uruchom `npm start` i otwórz http://localhost:3000.
3. Podaj odbiorcę i dziedzinę, wygeneruj kartkę i skopiuj obraz lub zapisz PNG.

Together AI generuje życzenia i dobiera motywy. Przeglądarka składa kartkę i nakłada polski tekst. Aby użyć ilustracji FLUX.2, ustaw `TOGETHER_IMAGE_ENDPOINT` na pełny adres własnego endpointu Together AI zgodnego z OpenAI Images API, kończący się na `/images/generations`. Klucz pozostaje po stronie serwera. Opis odbiorcy i dziedzina są przesyłane do Together AI podczas generowania.

Aby generować ilustracje modelem FLUX.2 Klein 4B na fal.ai, ustaw `FAL_KEY` po stronie serwera. Alternatywnie ustaw `OPENAI_API_KEY`, aby użyć modelu `gpt-image-2.6-flare`. Model otrzymuje opis dziedziny, a polskie życzenia są nakładane w przeglądarce. Przy kilku skonfigurowanych źródłach pierwszeństwo ma fal.ai, następnie OpenAI i dedykowany endpoint Together AI.
