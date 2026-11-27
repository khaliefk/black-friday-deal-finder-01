// Bargain Board's rendering: deal cards, the deal detail page, and the stats
// strip. Pure string builders, no DOM writes here; main.js puts the strings
// on the page. Every card shows the product, store, sale price, usual price,
// discount, store link, check time and the verdict signal.

import { discountPct, money, savedUsd, verdictLabel } from "./data.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function priceHtml(deal) {
  const per = deal.per ? `<span class="per">/${deal.per}</span>` : "";
  return `<span class="price">${money(deal.price)}${per}</span>`;
}

export function card(deal) {
  const pct = discountPct(deal);
  const per = deal.per ? `/${deal.per}` : "";
  return `
<article class="card" data-id="${deal.id}">
  <div class="card-top">
    <span class="store">${esc(deal.store)}</span>
    <span class="verdict verdict-${deal.verdict}">${verdictLabel(deal.verdict)}</span>
  </div>
  <h3><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
  <p class="cat">${esc(deal.category)}</p>
  <div class="prices">
    <span class="price">${money(deal.price)}${per}</span>
    <span class="was">${money(deal.was)}${per}</span>
    <span class="off">-${pct}%</span>
  </div>
  <p class="save">You save ${money(savedUsd(deal))}${deal.per ? " a month" : ""}</p>
  <p class="note">${esc(deal.note)}</p>
  <div class="card-foot">
    <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &rarr;</a>
    <a class="details" href="#/deal/${deal.id}">Details</a>
  </div>
  <p class="checked">Checked ${esc(deal.checked.slice(0, 16).replace("T", " "))} UTC &middot; ${esc(deal.source)}</p>
</article>`;
}

export function rows(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. Try clearing the search or picking another category.</p>`;
  }
  return list.map(card).join("\n");
}

export function stats(dealList) {
  const stores = new Set(dealList.map((d) => d.store)).size;
  const best = dealList.reduce((a, b) => (discountPct(b) > discountPct(a) ? b : a), dealList[0]);
  const totalSaved = dealList.reduce((s, d) => s + savedUsd(d), 0);
  return `
<section class="stats">
  <div><strong>${dealList.length}</strong><span>deals checked</span></div>
  <div><strong>${stores}</strong><span>stores</span></div>
  <div><strong>-${discountPct(best)}%</strong><span>deepest cut: ${esc(best.title)}</span></div>
  <div><strong>${money(totalSaved)}</strong><span>total savings across the board</span></div>
</section>`;
}

export function detail(deal) {
  const pct = discountPct(deal);
  const per = deal.per ? `/${deal.per}` : "";
  const perNote = deal.per ? " Prices are per month." : "";
  return `
<article class="detail">
  <p class="back"><a href="#/">&larr; All deals</a></p>
  <div class="card-top">
    <span class="store">${esc(deal.store)}</span>
    <span class="verdict verdict-${deal.verdict}">${verdictLabel(deal.verdict)}</span>
  </div>
  <h2>${esc(deal.title)}</h2>
  <p class="cat">${esc(deal.category)}</p>
  <div class="prices big">
    <span class="price">${money(deal.price)}${per}</span>
    <span class="was">${money(deal.was)}${per}</span>
    <span class="off">-${pct}%</span>
  </div>
  <p class="save">You save ${money(savedUsd(deal))}${deal.per ? " every month" : ""} off the usual price.</p>
  <h3>Is it really a deal?</h3>
  <p class="verdict-text"><strong>${verdictLabel(deal.verdict)}.</strong> ${esc(deal.note)}${perNote}</p>
  <h3>How we checked it</h3>
  <p>Price read on <strong>${esc(deal.checked.slice(0, 10))}</strong> at ${esc(deal.checked.slice(11, 16))} UTC from <strong>${esc(deal.source)}</strong>, which names ${esc(deal.store)} and the price. The usual price is the store's list price shown beside the sale price in that source.</p>
  <p><a class="buy big" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &rarr;</a></p>
  <p class="checked">Checked ${esc(deal.checked.slice(0, 16).replace("T", " "))} UTC &middot; ${esc(deal.source)}</p>
</article>`;
}

export function missing() {
  return `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a>.</p>`;
}
