import { test } from "node:test";
import assert from "node:assert/strict";
import { QUOTES } from "../assets/quotes.js";

test("QUOTES ist ein Array mit mindestens 20 Einträgen", () => {
  assert.ok(Array.isArray(QUOTES));
  assert.ok(QUOTES.length >= 20, `nur ${QUOTES.length} Einträge`);
});

test("jeder Eintrag hat genau text und source als nicht leere Strings", () => {
  for (const q of QUOTES) {
    assert.equal(typeof q, "object");
    assert.notEqual(q, null);
    assert.deepEqual(Object.keys(q).sort(), ["source", "text"]);
    assert.equal(typeof q.text, "string");
    assert.equal(typeof q.source, "string");
    assert.ok(q.text.trim() !== "", "text leer");
    assert.ok(q.source.trim() !== "", "source leer");
  }
});

test("keine Dubletten", () => {
  const texts = QUOTES.map((q) => q.text.trim().toLowerCase());
  assert.equal(new Set(texts).size, texts.length);
});

test("nur Klartext, kein HTML", () => {
  for (const q of QUOTES) {
    assert.doesNotMatch(q.text, /[<>]|&[#a-z0-9]+;/i);
    assert.doesNotMatch(q.source, /[<>]|&[#a-z0-9]+;/i);
  }
});
