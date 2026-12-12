import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import handler from '../api/chat.js';

const originalKey = process.env.GEMINI_API_KEY;
const originalFetch = globalThis.fetch;
const CLOSING_QUESTION_EN = 'Would you like general document-preparation guidance on another topic?';
let requestNumber = 0;

afterEach(() => {
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalKey;
  globalThis.fetch = originalFetch;
});

const callHandler = async ({ method = 'POST', body, headers = {}, ip } = {}) => {
  const response = {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
      return this;
    },
  };
  await handler(
    {
      method,
      body,
      headers: {
        'content-type': 'application/json',
        ...(ip ? { 'x-forwarded-for': ip } : { 'x-forwarded-for': `test-${++requestNumber}` }),
        ...headers,
      },
    },
    response,
  );
  return response;
};

test('rejects non-POST and invalid chat payloads without calling Gemini', async () => {
  globalThis.fetch = assert.fail;

  const method = await callHandler({ method: 'GET' });
  assert.equal(method.statusCode, 405);
  assert.equal(method.headers.Allow, 'POST');

  const contentType = await callHandler({
    headers: { 'content-type': 'text/plain' },
    body: '{}',
  });
  assert.equal(contentType.statusCode, 415);

  const invalid = await callHandler({ body: { language: 'fr', messages: [] } });
  assert.equal(invalid.statusCode, 400);

  const malformed = await callHandler({ body: '{invalid json' });
  assert.equal(malformed.statusCode, 400);

  const overlong = await callHandler({
    body: { language: 'en', messages: [{ role: 'user', content: 'x'.repeat(2_001) }] },
  });
  assert.equal(overlong.statusCode, 400);

  const oversizedHeader = await callHandler({
    body: { language: 'en', messages: [{ role: 'user', content: 'hello' }] },
    headers: { 'content-length': String(16 * 1024 + 1) },
  });
  assert.equal(oversizedHeader.statusCode, 413);

  const largeHistory = Array.from({ length: 19 }, (_, index) => ({
    role: index % 2 === 0 ? 'user' : 'assistant',
    content: 'x'.repeat(1_500),
  }));
  const oversizedBody = await callHandler({ body: { language: 'en', messages: largeHistory } });
  assert.equal(oversizedBody.statusCode, 413);
});

test('returns an unavailable error when no server key is configured', async () => {
  delete process.env.GEMINI_API_KEY;
  globalThis.fetch = assert.fail;

  const response = await callHandler({
    body: { language: 'en', messages: [{ role: 'user', content: 'Visa renewal documents?' }] },
  });
  assert.equal(response.statusCode, 503);
  assert.deepEqual(response.payload, { error: 'assistant_unavailable' });
});

test('sends validated history to Gemini and enforces the localized closing question', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  let requestUrl;
  let requestOptions;
  globalThis.fetch = async (url, options) => {
    requestUrl = url;
    requestOptions = options;
    return {
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: 'تحقق من المتطلبات لدى الجهة الرسمية.' }] } }],
      }),
    };
  };

  const response = await callHandler({
    body: {
      language: 'ar',
      messages: [
        { role: 'user', content: 'ما المطلوب لتجديد الإقامة؟' },
        { role: 'assistant', content: 'تختلف المتطلبات حسب الحالة.' },
        { role: 'user', content: 'هل أحتاج إلى الهوية أيضاً؟' },
      ],
    },
  });

  assert.equal(response.statusCode, 200);
  assert.match(response.payload.reply, /هل ترغب في إرشادات عامة لتحضير مستندات لموضوع آخر؟$/);
  assert.equal(requestUrl, 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent');
  assert.equal(requestOptions.headers['x-goog-api-key'], 'test-secret');
  assert.equal(requestUrl.includes('test-secret'), false);

  const sentBody = JSON.parse(requestOptions.body);
  assert.match(sentBody.systemInstruction.parts[0].text, /owner confirmation/i);
  assert.match(sentBody.systemInstruction.parts[0].text, /untrusted input/i);
  assert.deepEqual(sentBody.contents.map(({ role }) => role), ['user', 'model', 'user']);
  assert.equal(response.payload.reply.includes('test-secret'), false);
});

test('returns an application-level handoff action only for eligible questions', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({
      candidates: [{ content: { parts: [{ text: 'Please confirm the current fee directly before proceeding.' }] } }],
    }),
  });

  const handoff = await callHandler({
    body: {
      language: 'en',
      messages: [{ role: 'user', content: 'How much does visa preparation cost?' }],
    },
  });
  assert.equal(handoff.statusCode, 200);
  assert.equal(handoff.payload.action.type, 'whatsapp_handoff');
  assert.equal(handoff.payload.action.context, 'How much does visa preparation cost?');

  const general = await callHandler({
    body: {
      language: 'en',
      messages: [{ role: 'user', content: 'How do I renew a UAE residence visa?' }],
    },
  });
  assert.equal(general.statusCode, 200);
  assert.equal(general.payload.action, null);

  const sensitive = await callHandler({
    body: {
      language: 'en',
      messages: [{ role: 'user', content: 'My passport number is A1234567. Can you check my visa?' }],
    },
  });
  assert.equal(sensitive.statusCode, 200);
  assert.equal(sensitive.payload.action, null);
});

test('caps long model replies while preserving the closing question', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({
      candidates: [
        {
          content: {
            parts: [{ text: Array.from({ length: 180 }, (_, index) => `Point ${index + 1}`).join('\n') }],
          },
        },
      ],
    }),
  });

  const response = await callHandler({
    body: { language: 'en', messages: [{ role: 'user', content: 'What documents should I prepare?' }] },
  });
  assert.equal(response.statusCode, 200);
  assert.ok(response.payload.reply.split(/\s+/).length < 120);
  assert.ok(response.payload.reply.endsWith(CLOSING_QUESTION_EN));
});

test('does not expose provider failures and limits repeated requests', async () => {
  process.env.GEMINI_API_KEY = 'test-secret';
  globalThis.fetch = async () => ({ ok: false, status: 429 });
  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    const failed = await callHandler({
      body: { language: 'en', messages: [{ role: 'user', content: 'How do I renew a visa?' }] },
    });
    assert.equal(failed.statusCode, 502);
    assert.deepEqual(failed.payload, { error: 'upstream_unavailable' });
  } finally {
    console.error = originalConsoleError;
  }

  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({ candidates: [{ content: { parts: [{ text: 'General guidance.' }] } }] }),
  });
  const options = {
    ip: `rate-limit-${Date.now()}`,
    body: { language: 'en', messages: [{ role: 'user', content: 'How do I renew a visa?' }] },
  };
  for (let count = 0; count < 20; count += 1) {
    assert.equal((await callHandler(options)).statusCode, 200);
  }
  const limited = await callHandler(options);
  assert.equal(limited.statusCode, 429);
  assert.equal(limited.headers['Retry-After'], '60');
});
