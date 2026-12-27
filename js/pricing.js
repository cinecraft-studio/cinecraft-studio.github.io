/* Builds the plan cards, price lists, rate card tabs and add-ons from js/pricing-data.js. */
(() => {
  "use strict";
  const data = window.CINECRAFT_PRICING;
  if (!data) return;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const prices = new Map();
  for (const c of data.categories) for (const [name, price] of c.items) prices.set(name, price);

  // On the home page the plan buttons go to the quote form on the same page; elsewhere to the home page's form.
  const formHere = !!document.querySelector("[data-brief]");
  const planHref = (id) => `${formHere ? "" : "index.html"}?plan=${id}#brief`;

  // A part in brackets, like (5–10 min), stays on one line.
  const nameHtml = (name) => esc(name).replace(/\([^)]*\)/g, (m) => `<span class="nobr">${m}</span>`);
  const rate = (name, priceHtml) =>
    `<li><span class="rates__name">${nameHtml(name)}</span><span class="rates__price">${priceHtml}</span></li>`;
  const from = (n) => `<small>From</small> $${n}`;

  for (const box of document.querySelectorAll("[data-plans]")) {
    box.innerHTML = data.plans.map((p) => `
      <li class="plan${p.recommended ? " plan--recommended" : ""}">
        <div class="plan__top">
          <h3 class="plan__name">${esc(p.name)}</h3>
          ${p.recommended ? '<p class="plan__flag">Recommended</p>' : ""}
        </div>
        <p class="plan__price"><span class="plan__amount">$${p.price}</span><span class="plan__period">/ month</span></p>
        <p class="plan__for">${esc(p.for)}</p>
        <ul class="plan__list">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <a class="ts-button plan__cta" href="${planHref(p.id)}" data-plan="${p.id}">Choose ${esc(p.name)}</a>
      </li>`).join("");
  }

  for (const box of document.querySelectorAll("[data-plan-notes]")) {
    box.innerHTML = data.planNotes.map((n) => `<li>${esc(n)}</li>`).join("");
  }

  for (const box of document.querySelectorAll("[data-popular]")) {
    box.innerHTML = data.popular.map((x) => rate(x.label || x.item, from(prices.get(x.item)))).join("");
  }

  // Home page: one tile per one-off service. A tile goes to the quote form with that kind of video picked (main.js).
  for (const box of document.querySelectorAll("[data-offers]")) {
    box.innerHTML = data.homePopular.map((x) => `
      <li><a class="offer" href="#brief" data-type="${esc(x.type)}">
        <span class="offer__frame offer__frame--${x.frame}" aria-hidden="true"></span>
        <span class="offer__go" aria-hidden="true"></span>
        <span class="offer__name">${nameHtml(x.label || x.item)}</span>
        <span class="offer__price"><small>From</small> $${prices.get(x.item)}<span class="visually-hidden">, get a quote</span></span>
      </a></li>`).join("");
  }

  for (const box of document.querySelectorAll("[data-addons]")) {
    box.innerHTML = data.addons.map((a) => rate(a.name, a.display ? esc(a.display) : from(a.price))).join("");
  }
  for (const box of document.querySelectorAll("[data-addons-note]")) box.textContent = data.addonsNote;

  // Rate card: one tab per category. Arrow keys move between tabs; each category has its own address (#cat-youtube).
  const card = document.querySelector("[data-ratecard]");
  if (card) {
    const tabs = data.categories.map((c, i) =>
      `<button class="tab" type="button" role="tab" id="tab-${c.id}" aria-controls="cat-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c.tab)}</button>`).join("");
    const panels = data.categories.map((c, i) => `
      <div class="tabpanel" role="tabpanel" id="cat-${c.id}" aria-labelledby="tab-${c.id}" tabindex="0"${i === 0 ? "" : " hidden"}>
        <h3 class="tabpanel__title">${esc(c.name)}</h3>
        <ul class="rates">${c.items.map(([n, p]) => rate(n, from(p))).join("")}</ul>
      </div>`).join("");
    card.innerHTML = `<div class="tabs" role="tablist" aria-label="Service categories">${tabs}</div>${panels}`;

    const buttons = [...card.querySelectorAll('[role="tab"]')];
    const select = (btn, focus) => {
      for (const b of buttons) {
        const on = b === btn;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        card.querySelector(`#${b.getAttribute("aria-controls")}`).hidden = !on;
      }
      if (focus) btn.focus();
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    buttons.forEach((b, i) => {
      b.addEventListener("click", () => {
        select(b);
        history.replaceState(null, "", `#${b.getAttribute("aria-controls")}`);
      });
      b.addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); select(buttons[(i + step + buttons.length) % buttons.length], true); }
        if (e.key === "Home") { e.preventDefault(); select(buttons[0], true); }
        if (e.key === "End") { e.preventDefault(); select(buttons.at(-1), true); }
      });
    });
    // pricing.html#cat-youtube opens that category, on load and when only the # part changes.
    const showHash = () => {
      const fromHash = buttons.find((b) => `#${b.getAttribute("aria-controls")}` === location.hash);
      if (fromHash) select(fromHash);
    };
    showHash();
    window.addEventListener("hashchange", showHash);
  }
})();
