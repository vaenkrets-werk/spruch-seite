import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("style.css", "utf8");
const js = readFileSync("assets/app.js", "utf8");

function vars() {
  return Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((m) => [m[1], m[2]]));
}
function lum(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test("color-scheme dark meta", () => {
  assert.match(html, /<meta name="color-scheme" content="dark">/);
});

test("background is at most as bright as #1a1a1a", () => {
  const bg = vars().bg;
  assert.ok(bg);
  assert.match(css, /background:\s*var\(--bg\)/);
  assert.ok(lum(bg) <= lum("#1a1a1a"));
});

test("all text colors have contrast >= 7:1", () => {
  const v = vars();
  const used = [...css.matchAll(/(?<![-\w])color:\s*([^;]+);/g)].map((m) => m[1].trim()).filter((x) => x !== "dark");
  assert.ok(used.length >= 4);
  for (const u of used) {
    const name = u.match(/^var\(--([\w-]+)\)$/)?.[1];
    assert.ok(name && v[name], `color must use a defined variable: ${u}`);
    assert.ok(ratio(v[name], v.bg) >= 7, `${name} contrast ${ratio(v[name], v.bg)}`);
  }
});

test("no external resources, CSP present", () => {
  assert.match(html, /<meta http-equiv="Content-Security-Policy" content="default-src 'self'">/);
  for (const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    assert.doesNotMatch(m[1], /^(?:[a-z]+:)?\/\//i, m[1]);
  }
  assert.doesNotMatch(css, /@import|@font-face|url\(/);
  assert.doesNotMatch(js, /innerHTML/);
});
