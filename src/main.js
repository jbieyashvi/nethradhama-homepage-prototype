import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./styles/tokens.css";
import "./styles/main.css";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Mobile menu ---------- */
const toggle = $(".menu-toggle");
const menu = $("#mobile-menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  $(".visually-hidden", toggle).textContent = open ? "Close menu" : "Open menu";
  $("use", toggle).setAttribute("href", open ? "#i-close" : "#i-menu");
  menu.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
  document.body.classList.toggle("menu-open", open);
  if (open) $("a", menu)?.focus();
}
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
});
window.matchMedia("(min-width: 1061px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

/* ---------- Header shadow + current nav link ---------- */
const header = $(".site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const navLinks = $$(".primary-nav a");
const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute("href") === `#${entry.target.id}`;
        a.classList.toggle("is-current", on);
        on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => io.observe(s));

/* ---------- Accessible tabs (roving tabindex, arrow keys) ---------- */
$$('[role="tablist"]').forEach((list) => {
  const tabs = $$('[role="tab"]', list);
  const select = (tab, focus = true) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab, false));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next); }
    });
  });
});

/* ---------- Links to a treatment (#t-…) open that speciality in the explorer ---------- */
function openTreatment(hash) {
  const tab = hash && hash.startsWith("#t-") ? document.querySelector(`.tx__tab${hash}`) : null;
  if (!tab) return false;
  tab.click();
  tab.scrollIntoView({ block: "nearest", inline: "center" });
  return true;
}
$$('a[href^="#t-"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const hash = a.getAttribute("href");
    if (!openTreatment(hash)) return;
    e.preventDefault();
    $("#treatments").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", hash);
  })
);
openTreatment(location.hash);
window.addEventListener("hashchange", () => openTreatment(location.hash));

/* ---------- Doctor filter ---------- */
const filters = $$(".filter");
const doctors = $$(".doctor");
const empty = $(".doctors__empty");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    let shown = 0;
    doctors.forEach((d) => {
      const match = f === "all" || d.dataset.tags.split(" ").includes(f);
      d.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
  })
);

// "See specialists" in a treatment panel jumps to Doctors with that filter applied
$$(".tx__docs").forEach((a) =>
  a.addEventListener("click", () => {
    const btn = $(`.filter[data-filter="${a.dataset.docFilter}"]`);
    if (btn) btn.click();
  })
);

/* ---------- Booking links prefill the form ---------- */
const form = $("#booking-form");
const fe = form.elements;
const bookSection = $("#book");
$$("[data-book]").forEach((link) =>
  link.addEventListener("click", (e) => {
    const { speciality, doctor, location } = link.dataset;
    if (speciality) fe.speciality.value = speciality;
    if (doctor) fe.doctor.value = doctor;
    if (location) fe.location.value = location;
    e.preventDefault();
    bookSection.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", "#book");
    // Move focus to the first field so keyboard & screen-reader users land in the form
    setTimeout(() => fe.name.focus({ preventScroll: true }), 400);
  })
);

/* ---------- Form validation (front-end only, nothing is sent) ---------- */
const today = new Date();
fe.date.min = today.toISOString().split("T")[0];

const rules = {
  name: (v) => v.trim().length > 1,
  phone: (v) => /^[0-9+\s-]{10,15}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 10,
  location: (v) => v !== "",
};
function validateField(name) {
  const el = fe[name];
  const ok = rules[name](el.value);
  el.setAttribute("aria-invalid", String(!ok));
  const err = document.getElementById(`f-${name}-err`);
  err.hidden = ok;
  ok ? el.removeAttribute("aria-describedby") : el.setAttribute("aria-describedby", err.id);
  return ok;
}
Object.keys(rules).forEach((n) => {
  fe[n].addEventListener("blur", () => fe[n].value && validateField(n));
  // Once a field has been flagged, clear the error as soon as it's fixed (avoids layout jumps on blur)
  const recheck = () => fe[n].getAttribute("aria-invalid") === "true" && validateField(n);
  fe[n].addEventListener("input", recheck);
  fe[n].addEventListener("change", recheck);
});
fe.consent.addEventListener("change", () => { if (fe.consent.checked) $("#f-consent-err").hidden = true; });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = Object.keys(rules).map((n) => [n, validateField(n)]);
  const consentOk = fe.consent.checked;
  $("#f-consent-err").hidden = consentOk;
  const firstBad = results.find(([, ok]) => !ok);
  if (firstBad) return fe[firstBad[0]].focus();
  if (!consentOk) return fe.consent.focus();

  const success = $(".form__success", form);
  const data = new FormData(form);
  const parts = [data.get("location"), data.get("speciality") || "General eye check", data.get("slot")];
  $(".form__success-text", success).textContent =
    `Thank you, ${data.get("name").trim()}. Our team will call ${data.get("phone").trim()} to confirm: ${parts.join(" · ")}.`;
  success.hidden = false;
  success.focus();
});

/* ---------- Hide sticky mobile CTA while the booking form is on screen ---------- */
const sticky = $(".sticky-cta");
new IntersectionObserver(([entry]) => sticky.classList.toggle("is-hidden", entry.isIntersecting), { threshold: 0.15 }).observe(bookSection);
