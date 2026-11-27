// DealHunt finder logic: renders the deal cards and wires up search, filters
// and sorting. Everything runs from the data in deals.js; nothing is fetched.

import { CHECKED, CATEGORIES, STORES, DEALS } from "./deals.js";

const SIGNAL_LABEL = {
  low: "New all-time low",
  strong: "Strong price",
  routine: "Routine sale",
};

const SIGNAL_NOTE = {
  low: "Lowest price ever tracked for this product.",
  strong: "A deep cut, well below the usual price.",
  routine: "A real discount, but one this product sees often.",
};

const state = {
  query: "",
  category: "All",
  store: "All stores",
  minOff: 0,
  sort: "discount",
};

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const emptyNote = document.getElementById("empty-note");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort-order");

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

function dealCard(deal) {
  const off = discountOf(deal);
  const saved = deal.was - deal.sale;
  const article = document.createElement("article");
  article.className = "card signal-" + deal.signal;
  article.dataset.id = deal.id;

  const tag = document.createElement("span");
  tag.className = "card-cat";
  tag.textContent = deal.cat;
  article.appendChild(tag);

  const badge = document.createElement("span");
  badge.className = "card-signal";
  badge.title = SIGNAL_NOTE[deal.signal];
  badge.textContent = SIGNAL_LABEL[deal.signal];
  article.appendChild(badge);

  const name = document.createElement("h3");
  name.className = "card-name";
  name.textContent = deal.name;
  article.appendChild(name);

  const store = document.createElement("p");
  store.className = "card-store";
  store.textContent = "at " + deal.store;
  article.appendChild(store);

  const prices = document.createElement("p");
  prices.className = "card-prices";
  const sale = document.createElement("span");
  sale.className = "sale";
  sale.textContent = money(deal.sale);
  const was = document.createElement("s");
  was.className = "was";
  was.textContent = money(deal.was);
  const pct = document.createElement("span");
  pct.className = "pct";
  pct.textContent = off + "% off";
  prices.append(sale, was, pct);
  article.appendChild(prices);

  const saveLine = document.createElement("p");
  saveLine.className = "card-save";
  saveLine.textContent = "You save " + money(saved) + " (" + off + "% off list)";
  article.appendChild(saveLine);

  const evidence = document.createElement("p");
  evidence.className = "card-evidence";
  evidence.textContent = deal.evidence;
  article.appendChild(evidence);

  if (deal.also) {
    const also = document.createElement("p");
    also.className = "card-also";
    also.textContent = deal.also;
    article.appendChild(also);
  }

  const meta = document.createElement("p");
  meta.className = "card-meta";
  meta.textContent = "Price checked " + CHECKED + " \u00b7 " + deal.source;
  article.appendChild(meta);

  const link = document.createElement("a");
  link.className = "card-link";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View at " + deal.store + " \u2192";
  article.appendChild(link);

  return article;
}

function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((deal) => {
    if (state.category !== "All" && deal.cat !== state.category) return false;
    if (state.store !== "All stores" && deal.store !== state.store) return false;
    if (discountOf(deal) < state.minOff) return false;
    if (q) {
      const hay = (deal.name + " " + deal.store + " " + deal.cat).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (state.sort === "discount") {
    list = list.slice().sort((a, b) => discountOf(b) - discountOf(a) || a.sale - b.sale);
  } else if (state.sort === "price-low") {
    list = list.slice().sort((a, b) => a.sale - b.sale);
  } else if (state.sort === "price-high") {
    list = list.slice().sort((a, b) => b.sale - a.sale);
  } else if (state.sort === "saving") {
    list = list.slice().sort((a, b) => b.was - b.sale - (a.was - a.sale));
  }
  return list;
}

function render() {
  const list = visibleDeals();
  grid.replaceChildren(...list.map(dealCard));
  countLine.textContent = list.length + (list.length === 1 ? " deal" : " deals") + " shown";
  emptyNote.hidden = list.length > 0;
}

function buildChips() {
  CATEGORIES.forEach((cat) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (cat === "All" ? " active" : "");
    chip.textContent = cat;
    chip.setAttribute("aria-pressed", cat === "All" ? "true" : "false");
    chip.addEventListener("click", () => {
      state.category = cat;
      categoryRow.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c === chip);
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      render();
    });
    categoryRow.appendChild(chip);
  });
}

function buildStoreOptions() {
  STORES.forEach((store) => {
    const opt = document.createElement("option");
    opt.value = store;
    opt.textContent = store;
    storeSelect.appendChild(opt);
  });
}

function totalSavings() {
  return DEALS.reduce((sum, deal) => sum + (deal.was - deal.sale), 0);
}

function renderStats() {
  document.getElementById("stat-deals").textContent = String(DEALS.length);
  document.getElementById("stat-stores").textContent = String(new Set(DEALS.map((d) => d.store)).size);
  document.getElementById("stat-savings").textContent = money(Math.round(totalSavings()));
  document.getElementById("stat-checked").textContent = CHECKED;
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  render();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener("change", () => {
  state.minOff = Number(discountSelect.value);
  render();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

buildChips();
buildStoreOptions();
renderStats();
render();
