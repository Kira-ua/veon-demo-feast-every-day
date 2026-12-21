// Page behaviour: header day/night, evening edge indicator, mobile call bar, tabs, menu.
// Everything degrades to visible static content without JS; motion respects prefers-reduced-motion via CSS.

const header = document.querySelector<HTMLElement>(".site-header");
const fields = Array.from(document.querySelectorAll<HTMLElement>("main > section[data-tone], footer[data-tone]"));

// Effect 2: the header follows the field under it (day / night).
function watchHeaderTone(): void {
  if (!header || !("IntersectionObserver" in window)) return;
  let io: IntersectionObserver | null = null;
  const setup = () => {
    io?.disconnect();
    const h = header.offsetHeight;
    const bottom = Math.max(0, window.innerHeight - h - 1);
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) header.dataset.tone = (e.target as HTMLElement).dataset.tone === "night" ? "night" : "day";
        }
      },
      { rootMargin: `-${h}px 0px -${bottom}px 0px` },
    );
    fields.forEach((f) => io!.observe(f));
  };
  setup();
  let t = 0;
  window.addEventListener("resize", () => { clearTimeout(t); t = window.setTimeout(setup, 150); });
}

// Header nav: mark the section in view.
function watchNav(): void {
  if (!("IntersectionObserver" in window)) return;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav a"));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const id = (e.target as HTMLElement).id;
        links.forEach((a) => (a.hash === `#${id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll<HTMLElement>("main > section[id]").forEach((s) => io.observe(s));
}

// FutureLink notes near the right edge open leftwards so they are never cut off.
function placeNotes(): void {
  const place = (el: HTMLElement) => {
    const note = el.querySelector<HTMLElement>(".future-link__note");
    if (!note) return;
    el.classList.remove("is-flip");
    const r = el.getBoundingClientRect();
    const w = note.offsetWidth;
    if (r.left + w > document.documentElement.clientWidth - 8) el.classList.add("is-flip");
  };
  document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
    el.addEventListener("pointerenter", () => place(el));
    el.addEventListener("focus", () => place(el));
  });
}

// Mobile call bar: appears after the first screen.
function watchCallbar(): void {
  const bar = document.querySelector<HTMLElement>(".callbar");
  const hero = document.getElementById("top");
  if (!bar || !hero || !("IntersectionObserver" in window)) return;
  bar.classList.add("is-hidden");
  new IntersectionObserver(([e]) => bar.classList.toggle("is-hidden", e.isIntersecting), { threshold: 0.15 }).observe(hero);
}

// Tabs «Все під ключ / Лише підрядник». Without JS both panels are shown one after another.
function setupTabs(): void {
  const list = document.querySelector<HTMLElement>(".tabs");
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") || ""));
  list.hidden = false;
  document.querySelector(".how")?.classList.add("has-tabs");
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[j];
      if (p) { p.hidden = !on; p.classList.toggle("is-entering", on); }
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (ev) => {
      const k = ev.key;
      if (k === "ArrowRight" || k === "ArrowLeft") {
        ev.preventDefault();
        select((i + (k === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length, true);
      } else if (k === "Home") { ev.preventDefault(); select(0, true); }
      else if (k === "End") { ev.preventDefault(); select(tabs.length - 1, true); }
    });
  });
  select(0);
}

// Mobile menu (<details>): close after choosing an anchor, on Escape and on outside click.
function setupMenu(): void {
  const menu = document.querySelector<HTMLDetailsElement>(".menu");
  if (!menu) return;
  const close = () => { menu.open = false; };
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { close(); menu.querySelector("summary")?.focus(); }
  });
  document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target as Node)) close(); });
}

watchHeaderTone();
watchNav();
placeNotes();
watchCallbar();
setupTabs();
setupMenu();
