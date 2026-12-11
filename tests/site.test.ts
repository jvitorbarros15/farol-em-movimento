import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { siteUrl } from "../lib/site";

const keys = ["NEXT_PUBLIC_SITE_URL", "VERCEL_PROJECT_PRODUCTION_URL"] as const;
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

test("uses NEXT_PUBLIC_SITE_URL trimmed without trailing slash", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "  https://movimento.example/ ";
  process.env.VERCEL_PROJECT_PRODUCTION_URL = "ignored.vercel.app";
  assert.equal(siteUrl(), "https://movimento.example");
});

test("falls back to the Vercel production url", () => {
  process.env.VERCEL_PROJECT_PRODUCTION_URL = "movimento.vercel.app";
  assert.equal(siteUrl(), "https://movimento.vercel.app");
});

test("falls back to localhost", () => {
  assert.equal(siteUrl(), "http://localhost:3000");
});
