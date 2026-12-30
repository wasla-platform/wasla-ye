/** حركات الواجهة: سلايدر العروض، والترويسة، والصفوف المسحوبة، والمفضلات. بدون مكتبات */
function ui() {
  const KEY = "wasla-fav",
    all = (s, r = document) => [...r.querySelectorAll(s)],
    calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const favs = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  };
  const off = [],
    seen = new WeakSet();
  const on = (t, e, f) => {
    t.addEventListener(e, f, { passive: true });
    off.push(() => t.removeEventListener(e, f));
  };
  const slider = (box) => {
    const track = box.querySelector(".slides"),
      dots = all(".dots button", box),
      n = track.children.length;
    let hold = 0;
    const at = () => Math.round(Math.abs(track.scrollLeft) / (track.clientWidth || 1)),
      go = (i) => track.scrollTo({ left: -i * track.clientWidth, behavior: calm ? "auto" : "smooth" });
    const mark = () => {
        const i = at();
        dots.forEach((d, k) => d.toggleAttribute("aria-current", k === i));
      },
      wait = () => {
        hold = Date.now() + 9000;
      };
    on(track, "scroll", mark);
    for (const e of ["pointerdown", "focusin", "touchstart", "pointermove"]) on(box, e, wait);
    dots.forEach((d, i) =>
      on(d, "click", () => {
        wait();
        go(i);
      }),
    );
    mark();
    if (n > 1 && !calm) {
      const t = setInterval(() => {
        if (!document.hidden && Date.now() > hold && box.isConnected && track.clientWidth && scrollY < box.offsetHeight)
          go((at() + 1) % n);
      }, 5000);
      off.push(() => clearInterval(t));
    }
  };
  const top = () => {
    const h = document.querySelector(".top.over"),
      s = document.querySelector("main:not([hidden]) .show");
    if (h) h.classList.toggle("solid", !s || scrollY > s.offsetHeight - h.offsetHeight * 2.2);
  };
  const sync = () => {
    const f = favs();
    for (const b of all("[data-fav]")) {
      const v = String(f.includes(b.dataset.fav));
      if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    }
    for (const s of all("[data-slider]"))
      if (!seen.has(s)) {
        seen.add(s);
        slider(s);
      }
    for (const a of all(".arrows")) {
      const k = a.closest(".strip")?.querySelector(".track");
      if (k) a.hidden = k.scrollWidth <= k.clientWidth + 2;
    }
    top();
  };
  on(window, "scroll", top);
  on(window, "storage", sync);
  on(document, "click", (e) => {
    const t = e.target,
      h = t.closest("[data-fav]"),
      g = t.closest("[data-go]");
    const a = t.closest("[data-hit]");
    if (a) navigator.sendBeacon?.("/api/event", a.dataset.hit + " banner");
    if (h) {
      const s = h.dataset.fav,
        f = favs();
      try {
        localStorage.setItem(KEY, JSON.stringify(f.includes(s) ? f.filter((x) => x !== s) : [s, ...f].slice(0, 100)));
      } catch {
        /* التخزين مغلق */
      }
      sync();
      h.classList.remove("pop");
      void h.offsetWidth;
      h.classList.add("pop");
      dispatchEvent(new Event("fav"));
    }
    if (g) {
      const k = g.closest(".strip").querySelector(".track");
      k.scrollBy({ left: -Number(g.dataset.go) * k.clientWidth * 0.8, behavior: calm ? "auto" : "smooth" });
    }
  });
  let q = 0;
  const m = new MutationObserver(() => {
    q ||= requestAnimationFrame(() => {
      q = 0;
      sync();
    });
  });
  m.observe(document.body, { childList: true, subtree: true });
  off.push(() => m.disconnect());
  sync();
  return () => off.forEach((f) => f());
}
