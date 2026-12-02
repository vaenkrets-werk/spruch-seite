import test from "node:test";
import assert from "node:assert/strict";
import { pickQuote, renderQuote, init } from "../assets/app.js";
import { FIXTURE } from "./fixture.js";

function fakeDoc() {
  const els = {};
  for (const id of ["quote-text", "quote-source", "hint"]) els[id] = { textContent: "", hidden: id === "hint" };
  return { els, getElementById: (id) => els[id] };
}

test("pickQuote can return every entry", () => {
  const seen = new Set();
  for (let i = 0; i < FIXTURE.length; i++) {
    seen.add(pickQuote(FIXTURE, () => i / FIXTURE.length));
  }
  assert.equal(seen.size, FIXTURE.length);
  assert.equal(pickQuote(FIXTURE, () => 0.9999999), FIXTURE[2]);
});

test("pickQuote returns null for empty or invalid list", () => {
  assert.equal(pickQuote([]), null);
  assert.equal(pickQuote(undefined), null);
});

test("text and source are written separately via textContent", () => {
  const doc = fakeDoc();
  renderQuote(doc, { text: "<b>x</b>", source: "Q" });
  assert.equal(doc.els["quote-text"].textContent, "<b>x</b>");
  assert.equal(doc.els["quote-source"].textContent, "Q");
});

test("init renders a fixture quote", async () => {
  const doc = fakeDoc();
  await init(doc, async () => ({ QUOTES: FIXTURE }), () => 0.5);
  assert.equal(doc.els["quote-text"].textContent, "Testspruch B");
  assert.equal(doc.els["quote-source"].textContent, "Quelle B");
  assert.equal(doc.els.hint.hidden, true);
});

test("init shows a calm hint when list is empty or module missing", async () => {
  for (const load of [async () => ({ QUOTES: [] }), async () => { throw new Error("missing"); }]) {
    const doc = fakeDoc();
    await init(doc, load);
    assert.equal(doc.els.hint.hidden, false);
    assert.notEqual(doc.els.hint.textContent, "");
  }
});
