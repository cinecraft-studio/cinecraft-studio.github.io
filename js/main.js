/* Cinecraft Studio. Plain JavaScript, no libraries. */
(() => {
  "use strict";

  // Before and after slider: the range input drives one number, --p (0 to 1).
  for (const box of document.querySelectorAll("[data-compare]")) {
    const range = box.querySelector("input[type=range]");
    const update = () => box.style.setProperty("--p", String(range.value / 100));
    range.addEventListener("input", update);
    update();
  }

  // Process timeline: the playhead sweeps across once, when it scrolls into view.
  const track = document.querySelector("[data-track]");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (track && !calm && "IntersectionObserver" in window) {
    track.setAttribute("data-armed", "");
    const watcher = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        track.removeAttribute("data-armed");
        watcher.disconnect();
      }
    }, { threshold: 0.6 });
    watcher.observe(track);
  }

  // Work player: each card links to the video on Google Drive; with JavaScript it plays here instead.
  const player = document.querySelector("[data-player]");
  const cards = [...document.querySelectorAll("[data-play]")];
  if (player && cards.length && typeof player.showModal === "function") {
    const frame = player.querySelector("[data-player-frame]");
    const title = player.querySelector("[data-player-title]");
    const drive = player.querySelector("[data-player-drive]");
    let current = 0;

    const show = (i) => {
      current = (i + cards.length) % cards.length;
      const card = cards[current];
      const id = card.dataset.play;
      const name = card.querySelector(".work-card__title").textContent.replace(/^Play\s*/, "");
      player.dataset.shape = card.dataset.shape;
      title.textContent = `${name} (${current + 1} of ${cards.length})`;
      frame.title = name;
      frame.src = `https://drive.google.com/file/d/${id}/preview`;
      drive.href = card.href;
    };

    cards.forEach((card, i) => card.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
      e.preventDefault();
      show(i);
      player.showModal();
    }));
    player.querySelectorAll("[data-player-step]").forEach((b) =>
      b.addEventListener("click", () => show(current + Number(b.dataset.playerStep))));
    player.querySelector("[data-player-close]").addEventListener("click", () => player.close());
    player.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "ArrowLeft") show(current - 1);
    });
    // A pointer click on the dimmed area outside the box closes it.
    player.addEventListener("click", (e) => {
      if (e.target !== player) return;
      const r = player.getBoundingClientRect();
      const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (outside) player.close();
    });
    player.addEventListener("close", () => {
      frame.src = "about:blank"; // stops the video
      cards[current].focus();
    });
  }

  // Quote brief: build the email text as the visitor types. Nothing is sent from the page.
  const form = document.querySelector("[data-brief]");
  const preview = document.querySelector("[data-preview]");
  const send = document.querySelector("[data-send]");
  const emailLink = document.querySelector("a[data-email]");
  const sendWa = document.querySelector("[data-send-wa]");
  const waLink = document.querySelector("a[data-whatsapp]");
  if (!form || !preview || !send) return;

  // The address lives in one place: the Gmail link's data-email in the contact section.
  const to = emailLink ? emailLink.dataset.email : "";
  // The WhatsApp number also lives in one place: the contact link (https://wa.me/<number>).
  const waNumber = waLink ? (waLink.getAttribute("href").match(/wa\.me\/(\d+)/) || [])[1] : "";
  const studio = form.dataset.studio || "the studio";
  const value = (name) => (form.elements[name]?.value || "").trim();

  // Monthly plans come from js/pricing-data.js: they fill the plan list in the form.
  const plans = window.CINECRAFT_PRICING?.plans || [];
  const planSelect = form.querySelector("[data-plan-select]");
  if (planSelect) for (const p of plans) planSelect.add(new Option(`${p.name}, $${p.price} / month`, p.id));
  const chosenPlan = () => plans.find((p) => p.id === value("plan"));

  const readable = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(undefined, { dateStyle: "long" });
  };

  function compose() {
    const type = value("type");
    const plan = chosenPlan();
    const subject = plan ? `Plan request: ${plan.name} ($${plan.price} / month)` : "Quote request: " + type;
    const who = value("name");
    const ask = plan
      ? `I'm interested in the ${plan.name} plan ($${plan.price} / month), mostly for this: ${type}.`
      : `I'd like a quote for this: ${type}.`;
    const lines = [`Hi ${studio},`, "", (who ? `I'm ${who}. ` : "") + ask, ""];
    const facts = [
      ["Footage", value("amount")],
      ["Link to the footage", value("link")],
      ["Budget", value("budget")],
      ["Deadline", value("date") ? readable(value("date")) : ""],
    ].filter(([, v]) => v);
    for (const [k, v] of facts) lines.push(`${k}: ${v}`);
    if (facts.length) lines.push("");
    if (value("notes")) lines.push(value("notes"), "");
    lines.push("Thanks" + (who ? `,\n${who}` : ""));
    return { subject, body: lines.join("\n") };
  }

  function update() {
    const { subject, body } = compose();
    preview.textContent = `Subject: ${subject}\n\n${body}`;
    // Gmail's compose window, with the address, subject and message filled in.
    send.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (sendWa && waNumber) sendWa.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;
  }

  function goToForm() {
    update();
    history.replaceState(null, "", "#brief");
    // Focus first: moving focus after the scroll starts would cancel a smooth scroll.
    form.elements.name.focus({ preventScroll: true });
    document.getElementById("brief").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }
  const plainClick = (e) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0);

  // "Choose" buttons on the plan cards: on this page they pick the plan in the form instead of reloading.
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-plan]");
    if (!link || !planSelect || !plainClick(e)) return;
    e.preventDefault();
    planSelect.value = link.dataset.plan;
    goToForm();
  });
  // One-time edit tiles: they pick that kind of video in the form and clear any plan.
  const typeSelect = form.elements.type;
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-type]");
    if (!link || !typeSelect || !plainClick(e)) return;
    e.preventDefault();
    if ([...typeSelect.options].some((o) => o.value === link.dataset.type)) typeSelect.value = link.dataset.type;
    if (planSelect) planSelect.value = "";
    goToForm();
  });
  // Arriving from pricing.html (index.html?plan=growth#brief).
  const planFromUrl = new URLSearchParams(location.search).get("plan");
  if (planSelect && plans.some((p) => p.id === planFromUrl)) planSelect.value = planFromUrl;

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  form.addEventListener("submit", (e) => e.preventDefault());
  update();
})();
