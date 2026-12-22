import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { createApp } from './server.js';

async function start(t, options) {
  const server = createApp(options).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  return 'http://127.0.0.1:' + server.address().port;
}

function submit(url, data) {
  return fetch(url + '/api/card', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

const input = { recipient: 'Ania', field: 'Informatyka' };
const wishes = 'Niech każdy świąteczny program kończy się radością!';

test('serves the form, validates input and reports missing credentials', async (t) => {
  const base = await start(t, { env: {} });
  assert.match(await (await fetch(base)).text(), /Wygeneruj kartkę/);
  assert.equal((await submit(base, { ...input, field: ' ' })).status, 400);
  assert.equal((await submit(base, input)).status, 503);
});

for (const withImage of [false, true]) {
  test('generates personalized data ' + (withImage ? 'with FLUX artwork' : 'without FLUX'), async (t) => {
    const calls = [];
    const base = await start(t, {
      env: {
        TOGETHER_API_KEY: 'test-key',
        TOGETHER_IMAGE_ENDPOINT: withImage ? 'https://api.together.ai/v1/deployment-request/test/images/generations' : '',
      },
      request: async (url, options) => {
        calls.push(url);
        assert.equal(options.headers.Authorization, 'Bearer test-key');
        const payload = JSON.parse(options.body);
        if (url.endsWith('chat/completions')) {
          assert.deepEqual(JSON.parse(payload.messages[1].content), input);
          return Response.json({ choices: [{ message: { content: JSON.stringify({ wishes, motifs: ['💻', 'invalid', '💻'] }) } }] });
        }
        assert.match(payload.prompt, /Informatyka/);
        return Response.json({ data: [{ b64_json: 'iVBORw0KGgo=' }] });
      },
    });
    const result = await submit(base, input);
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { wishes, motifs: ['💻'], artwork: withImage ? 'iVBORw0KGgo=' : null });
    assert.equal(calls.length, withImage ? 2 : 1);
  });
}

test('reports API errors and permits another attempt', async (t) => {
  const base = await start(t, {
    env: { TOGETHER_API_KEY: 'test-key' },
    request: async () => new Response(null, { status: 401 }),
  });
  assert.equal((await submit(base, input)).status, 502);
  assert.equal((await submit(base, input)).status, 502);
});

test('generates OpenAI artwork from the field using a separate server-side key', async (t) => {
  const base = await start(t, {
    env: { TOGETHER_API_KEY: 'together-test', OPENAI_API_KEY: 'openai-test' },
    request: async (url, options) => {
      if (url === 'https://api.together.ai/v1/chat/completions') {
        assert.equal(options.headers.Authorization, 'Bearer together-test');
        return Response.json({ choices: [{ message: { content: JSON.stringify({ wishes }) } }] });
      }
      assert.equal(url, 'https://api.openai.com/v1/images/generations');
      assert.equal(options.headers.Authorization, 'Bearer openai-test');
      const { model, prompt, output_format } = JSON.parse(options.body);
      assert.equal(model, 'gpt-image-2.6-flare');
      assert.equal(output_format, 'png');
      assert.match(prompt, /Informatyka/);
      assert.doesNotMatch(prompt, /Ania/);
      return Response.json({ data: [{ b64_json: 'iVBORw0KGgo=' }] });
    },
  });
  const response = await submit(base, input);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { wishes, motifs: [], artwork: 'iVBORw0KGgo=' });
});
