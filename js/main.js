/* Northcut Studio starter. Plain JavaScript, no libraries. */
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

  // Quote brief: build the email text as the visitor types. Nothing is sent from the page.
  const form = document.querySelector("[data-brief]");
  const preview = document.querySelector("[data-preview]");
  const send = document.querySelector("[data-send]");
  const emailLink = document.querySelector("a[data-email]");
  if (!form || !preview || !send) return;

  // The address lives in one place: the contact link in index.html.
  const to = emailLink ? emailLink.getAttribute("href").replace(/^mailto:/i, "") : "";
  const studio = form.dataset.studio || "the studio";
  const value = (name) => (form.elements[name]?.value || "").trim();

  const readable = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(undefined, { dateStyle: "long" });
  };

  function compose() {
    const type = value("type");
    const subject = "Quote request: " + type;
    const who = value("name");
    const lines = [`Hi ${studio},`, "", who ? `I'm ${who}. I'd like a quote for this: ${type}.` : `I'd like a quote for this: ${type}.`, ""];
    const facts = [
      ["Footage", value("amount")],
      ["Link to the footage", value("link")],
      ["Will be published on", value("where")],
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
    // Mail apps expect CRLF line breaks inside a mailto link.
    send.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  }

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  form.addEventListener("submit", (e) => e.preventDefault());
  update();
})();
