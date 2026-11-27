// Bargain Board's wiring: hash routes, the toolbar, and rendering.
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal's page
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { categories, deals, stores, CHECKED_LABEL } from "./data.js";
import { apply, blankState } from "./filters.js";
import { detail, missing, rows, stats } from "./render.js";

const app = document.getElementById("app");
const state = blankState();
let chipsBuilt = false;

function option(value, label) {
  return `<option value="${value}">${label}</option>`;
}

function toolbar() {
  return `
<section class="toolbar">
  <input id="q" type="search" placeholder="Search deals, stores, products&hellip;" value="${state.query}" aria-label="Search deals">
  <div class="chips" id="chips">
    ${["All", ...categories].map((c) => `<button type="button" data-cat="${c}" class="${state.category === c ? "on" : ""}">${c}</button>`).join("")}
  </div>
  <div class="selects">
    <label>Store
      <select id="store">
        ${["All", ...stores].map((s) => `<option value="${s}" ${state.store === s ? "selected" : ""}>${s}</option>`).join("")}
      </select>
    </label>
    <label>At least
      <select id="minoff">
        ${[0, 20, 30, 40, 50].map((n) => `<option value="${n}" ${state.minOff === n ? "selected" : ""}>${n === 0 ? "Any discount" : n + "% off"}</option>`).join("")}
      </select>
    </label>
    <label>Sort by
      <select id="sort">
        ${option("discount", "Biggest % off")}
        ${option("saved", "Most dollars saved")}
        ${option("price-asc", "Price: low to high")}
        ${option("price-desc", "Price: high to low")}
        ${option("name", "Name A to Z")}
      </select>
    </label>
  </div>
</section>`;
}

function renderList() {
  const list = apply(state);
  document.title = "Bargain Board — Black Friday 2026 deals";
  app.innerHTML = `
    ${stats(deals)}
    ${toolbar()}
    <p class="count">Showing <strong>${list.length}</strong> of ${deals.length} deals &middot; all prices checked ${CHECKED_LABEL}</p>
    <section class="deals">${rows(list)}</section>`;
  const sort = app.querySelector("#sort");
  sort.value = state.sort;
  app.querySelector("#q").addEventListener("input", (e) => {
    state.query = e.target.value;
    refresh();
  });
  app.querySelector("#store").addEventListener("change", (e) => {
    state.store = e.target.value;
    refresh();
  });
  app.querySelector("#minoff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    refresh();
  });
  sort.addEventListener("change", (e) => {
    state.sort = e.target.value;
    refresh();
  });
  app.querySelectorAll("#chips button").forEach((b) => {
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      renderList();
      window.__shotReady = true;
    });
  });
}

function refresh() {
  const list = apply(state);
  const count = app.querySelector(".count");
  if (count) {
    count.innerHTML = `Showing <strong>${list.length}</strong> of ${deals.length} deals &middot; all prices checked ${CHECKED_LABEL}`;
  }
  const shown = app.querySelector(".deals");
  if (shown) shown.innerHTML = rows(list);
}

function render() {
  window.__shotReady = false;
  // Deep-linkable filters: #/?cat=Audio&sort=discount&store=Amazon&minoff=40
  const qIndex = location.hash.indexOf("?");
  if (qIndex !== -1) {
    const params = new URLSearchParams(location.hash.slice(qIndex + 1));
    const cat = params.get("cat");
    if (cat && (cat === "All" || categories.includes(cat))) state.category = cat;
    const sort = params.get("sort");
    if (sort) state.sort = sort;
    const store = params.get("store");
    if (store && (store === "All" || stores.includes(store))) state.store = store;
    const minOff = params.get("minoff");
    if (minOff) state.minOff = Number(minOff);
  }
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Board`;
    app.innerHTML = found ? detail(found) : missing();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
