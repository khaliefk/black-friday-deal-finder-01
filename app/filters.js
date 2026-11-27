// Bargain Board's search, filter and sort. One job: take the full deal list
// plus the toolbar's state and return the deals to show, in order. Nothing
// here touches the DOM; main.js reads the toolbar and calls apply().

import { deals, discountPct, savedUsd } from "./data.js";

export function blankState() {
  return { query: "", category: "All", store: "All", minOff: 0, sort: "discount" };
}

export function apply(state) {
  const q = state.query.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (q) {
      const hay = `${d.title} ${d.store} ${d.category} ${d.note} ${d.source}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  switch (state.sort) {
    case "discount":
      list.sort((a, b) => discountPct(b) - discountPct(a));
      break;
    case "saved":
      list.sort((a, b) => savedUsd(b) - savedUsd(a));
      break;
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "name":
      list.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }
  return list;
}
