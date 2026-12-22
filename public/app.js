const form = document.querySelector('form');
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const status = document.querySelector('#status');
const generate = document.querySelector('#generate');
const actions = document.querySelector('#actions');
const copy = document.querySelector('#copy');
const download = document.querySelector('#download');
let cardBlob;

function wrap(text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/u)) {
    const candidate = line ? line + ' ' + word : word;
    if (line && ctx.measureText(candidate).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function ornament(x, y, radius, color, symbol) {
  ctx.strokeStyle = '#d5b875';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 58);
  ctx.lineTo(x, y);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fff3ce';
  ctx.font = '56px system-ui';
  ctx.fillText(symbol, x, y + 20);
}

function paint(wishes, motifs, artwork, recipient = '') {
  ctx.fillStyle = '#f6e8cd';
  ctx.fillRect(0, 0, 1080, 900);
  ctx.textAlign = 'center';

  if (artwork) {
    const scale = Math.max(990 / artwork.width, 490 / artwork.height);
    const width = 990 / scale;
    const height = 490 / scale;
    ctx.drawImage(artwork, (artwork.width - width) / 2, (artwork.height - height) / 2,
      width, height, 45, 45, 990, 490);
  } else {
    ctx.fillStyle = '#24463a';
    ctx.fillRect(45, 45, 990, 490);
    ctx.fillStyle = '#e5cc91';
    for (let i = 0; i < 56; i++) {
      const x = 70 + (i * 163) % 940;
      const y = 65 + (i * 113) % 450;
      ctx.fillRect(x, y, i % 4 + 2, i % 4 + 2);
    }
    ornament(270, 275, 94, '#873a36', motifs[0] || '✦');
    ornament(540, 354, 124, '#a34739', '❄');
    ornament(810, 250, 85, '#873a36', motifs[1] || '✦');
  }

  ctx.strokeStyle = '#af8b50';
  ctx.lineWidth = 3;
  ctx.strokeRect(25, 25, 1030, 850);
  ctx.fillStyle = '#27453a';
  ctx.font = 'bold 68px Georgia';
  ctx.fillText('Wesołych Świąt!', 540, 639, 950);
  if (recipient) {
    ctx.fillStyle = '#873a36';
    ctx.font = 'bold 38px Georgia';
    ctx.fillText(recipient, 540, 694, 900);
    ctx.fillStyle = '#27453a';
  }
  ctx.font = '36px Georgia';
  const lines = wrap(wishes, 900);
  const lineHeight = Math.min(42, (recipient ? 132 : 168) / lines.length);
  const firstLine = recipient ? 744 : 715;
  ctx.font = Math.min(36, lineHeight * .86) + 'px Georgia';
  lines.forEach((line, index) => ctx.fillText(line, 540, firstLine + index * lineHeight, 900));
  canvas.setAttribute('aria-label', ['Kartka bożonarodzeniowa.', recipient, 'Wesołych Świąt!', wishes].filter(Boolean).join(' '));
}

function loadArtwork(base64) {
  if (!base64) return null;
  const image = new Image();
  image.src = 'data:image/png;base64,' + base64;
  return image.decode().then(() => image);
}

paint('Niech te Święta przyniosą Ci spokój, radość i mnóstwo dobrej inspiracji.', [], null);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (generate.disabled) return;
  const data = Object.fromEntries(new FormData(form));
  if (!data.recipient.trim() || !data.field.trim()) {
    status.textContent = 'Wpisz odbiorcę i jego dziedzinę.';
    return;
  }
  generate.disabled = true;
  status.textContent = 'Tworzę kartkę…';
  try {
    const response = await fetch('/api/card', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    const artwork = await loadArtwork(result.artwork);
    paint(result.wishes, result.motifs, artwork, data.recipient.trim());
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('Nie udało się przygotować pliku PNG.');
    if (cardBlob) URL.revokeObjectURL(download.href);
    cardBlob = blob;
    download.href = URL.createObjectURL(blob);
    actions.hidden = false;
    status.textContent = 'Kartka jest gotowa.';
  } catch (error) {
    status.textContent = error.message || 'Nie udało się utworzyć kartki.';
  } finally {
    generate.disabled = false;
  }
});

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': cardBlob })]);
    status.textContent = 'Obraz skopiowany do schowka.';
  } catch {
    status.textContent = 'Kopiowanie jest niedostępne. Użyj przycisku „Pobierz PNG”.';
  }
});
