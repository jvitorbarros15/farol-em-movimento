import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { ctaUrl, farolUrl, instagramUrl, whatsappUrl } from "../lib/links";

const keys = ["NEXT_PUBLIC_WHATSAPP_NUMBER", "NEXT_PUBLIC_FAROL_URL"] as const;
const saved: Record<string, string | undefined> = {};

beforeEach(() => {
  for (const k of keys) {
    saved[k] = process.env[k];
    delete process.env[k];
  }
});

afterEach(() => {
  for (const k of keys) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

test("builds a wa.me link with the encoded message", () => {
  assert.equal(
    whatsappUrl("5511999999999"),
    "https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20Farol%20em%20Movimento.",
  );
});

test("normalizes punctuation in the number", () => {
  assert.ok(whatsappUrl("+55 (11) 99999-9999")?.startsWith("https://wa.me/5511999999999?"));
});

test("rejects empty, undefined and invalid numbers", () => {
  assert.equal(whatsappUrl(undefined), null);
  assert.equal(whatsappUrl(""), null);
  assert.equal(whatsappUrl("   "), null);
  assert.equal(whatsappUrl("abc"), null);
  assert.equal(whatsappUrl("12345"), null);
  assert.equal(whatsappUrl("5511999999999999999"), null);
});

test("cta goes to WhatsApp when the number is set", () => {
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "5511999999999";
  assert.ok(ctaUrl().startsWith("https://wa.me/5511999999999"));
});

test("cta falls back to Instagram when the number is missing or invalid", () => {
  assert.equal(ctaUrl(), instagramUrl);
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "not-a-number";
  assert.equal(ctaUrl(), instagramUrl);
});

test("farol url uses the env value without trailing slash, else the default", () => {
  assert.equal(farolUrl(), "https://farol-ruby.vercel.app");
  process.env.NEXT_PUBLIC_FAROL_URL = " https://farol.example/ ";
  assert.equal(farolUrl(), "https://farol.example");
});
