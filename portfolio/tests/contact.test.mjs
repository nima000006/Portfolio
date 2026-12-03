import assert from "node:assert/strict";
import { env } from "node:process";
import { test } from "node:test";
import contact from "../api/contact.js";

const endpoint = "https://portfolio.example/api/contact";
const fields = { name: "Test Sender", email: "sender@example.com", message: "Portfolio inquiry" };

function json(data = fields, headers = {}) {
  return new Request(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://portfolio.example", ...headers },
    body: JSON.stringify(data),
  });
}

function setup(t, value, upstream = () => assert.fail("Unconfigured or invalid submissions must not be sent")) {
  const prior = env.CONTACT_FORM_ID;
  if (value === undefined) delete env.CONTACT_FORM_ID;
  else env.CONTACT_FORM_ID = value;
  t.after(() => {
    if (prior === undefined) delete env.CONTACT_FORM_ID;
    else env.CONTACT_FORM_ID = prior;
  });
  return t.mock.method(globalThis, "fetch", upstream);
}

async function expectStatus(request, status) {
  const response = await contact.fetch(request);
  assert.equal(response.status, status);
  assert.equal(response.headers.get("cache-control"), "no-store");
  const result = await response.json();
  assert.equal(result.ok, status === 200);
  assert.equal(typeof result.message, "string");
  return { response, result };
}

test("returns 503 without configuration or with a non-ID configuration", async (t) => {
  const send = setup(t, undefined);
  await expectStatus(json(), 503);
  env.CONTACT_FORM_ID = "https://example.com/any";
  await expectStatus(json(), 503);
  assert.equal(send.mock.callCount(), 0);
});

test("validates the method, origin, content type, field types and honeypot", async (t) => {
  const send = setup(t, "mockform");
  const { response } = await expectStatus(new Request(endpoint), 405);
  assert.equal(response.headers.get("allow"), "POST");
  await expectStatus(json(fields, { origin: "https://other.example" }), 403);
  await expectStatus(json(fields, { "sec-fetch-site": "cross-site" }), 403);
  await expectStatus(json(fields, { "content-type": "text/plain" }), 415);
  await expectStatus(new Request(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: "{" }), 400);
  await expectStatus(json({ ...fields, website: "bot" }), 400);
  await expectStatus(json({ ...fields, email: "bad-address" }), 400);
  await expectStatus(json({ ...fields, message: { text: "invalid" } }), 400);
  await expectStatus(json({ ...fields, message: "x".repeat(4001) }), 400);
  await expectStatus(json({ ...fields, name: "bad\r\nname" }), 400);
  assert.equal(send.mock.callCount(), 0);
});

test("limits the actual body size, with or without a content-length header", async (t) => {
  const send = setup(t, "mockform");
  await expectStatus(json(fields, { "content-length": "50000" }), 413);
  await expectStatus(json({ ...fields, padding: "ä".repeat(14000) }), 413);
  assert.equal(send.mock.callCount(), 0);
});

test("submits only validated fields to the configured endpoint and confirms acceptance", async (t) => {
  const send = setup(t, "mockform", async (url, options) => {
    assert.equal(url, "https://formspree.io/f/mockform");
    assert.equal(options.method, "POST");
    assert.equal(options.redirect, "error");
    assert.equal(options.headers.Accept, "application/json");
    assert.deepEqual(JSON.parse(options.body), fields);
    return Response.json({ next: "https://not-returned.example" });
  });
  const { result } = await expectStatus(json({
    ...fields,
    name: `  ${fields.name}  `,
    website: "",
    _cc: "untrusted@example.com",
    recipient: "untrusted@example.com",
  }), 200);
  assert.match(result.message, /accepted for delivery/);
  assert.equal(Object.keys(result).length, 2);
  assert.equal(send.mock.callCount(), 1);
});

test("does not claim success when Formspree rate-limits, fails, or returns an unexpected response", async (t) => {
  let reply = () => Response.json({ error: "private details" }, { status: 429 });
  setup(t, "mockform", async () => reply());
  await expectStatus(json(), 429);
  reply = () => Response.json({ error: "private details" }, { status: 403 });
  const { result } = await expectStatus(json(), 502);
  assert.doesNotMatch(result.message, /private details/);
  reply = () => Response.json({ ok: true });
  await expectStatus(json(), 502);
  reply = () => Response.json({ error: "could not submit", next: "https://ignored.example" });
  await expectStatus(json(), 502);
  reply = () => new Response("<html>", { status: 200 });
  await expectStatus(json(), 502);
  reply = () => { throw new Error("network failure"); };
  await expectStatus(json(), 502);
});
