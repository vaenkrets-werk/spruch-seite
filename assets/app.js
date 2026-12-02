export function pickQuote(list, random = Math.random) {
  if (!Array.isArray(list) || list.length === 0) return null;
  const i = Math.min(list.length - 1, Math.floor(random() * list.length));
  return list[i];
}

export function renderQuote(doc, quote) {
  doc.getElementById("quote-text").textContent = quote.text;
  doc.getElementById("quote-source").textContent = quote.source;
}

export function renderHint(doc, message) {
  const hint = doc.getElementById("hint");
  hint.textContent = message;
  hint.hidden = false;
  doc.getElementById("quote-source").hidden = true;
}

const EMPTY_HINT = "Gerade ist kein Spruch verfügbar. Schau später noch einmal vorbei.";

export async function init(doc, load, random = Math.random) {
  let list = [];
  try {
    list = (await load()).QUOTES;
  } catch {
    list = [];
  }
  const quote = pickQuote(list, random);
  if (!quote) return renderHint(doc, EMPTY_HINT);
  renderQuote(doc, quote);
}

if (typeof document !== "undefined") {
  init(document, () => import("./quotes.js"));
}
