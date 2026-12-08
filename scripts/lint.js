// Page checks for scripts/lint.py. Runs inside the rendered page.
// One function expression: lint.py passes it to page.evaluate(). To run it
// by hand, paste `(<this file>)({})` into a browser console.
//
// Each finding: {check, el, measured, extra}. lint.py owns the wording
// (rule, fix, severity); this file only measures.
(opts) => {
  opts = opts || {};
  const FLOOR = opts.floor ?? 5.0;
  const out = [];
  const add = (check, el, measured, extra) =>
    out.push({ check, el: el ? describe(el) : "page", measured, extra: extra || null });

  // ---------- helpers ----------
  function describe(el) {
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    else if (typeof el.className === "string" && el.className.trim())
      s += "." + el.className.trim().split(/\s+/).slice(0, 2).join(".");
    const t = (el.innerText || el.value || el.getAttribute("alt") || "").replace(/\s+/g, " ").trim();
    if (t) s += ' "' + (t.length > 40 ? t.slice(0, 39) + "…" : t) + '"';
    return s;
  }
  function parseColor(str) {
    const m = str && str.match(/rgba?\(([^)]+)\)/);
    if (!m) return null; // Chrome reports computed colors as rgb()/rgba()
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  }
  const over = (top, under) => {
    const a = top[3];
    return [0, 1, 2].map(i => top[i] * a + under[i] * (1 - a)).concat(1);
  };
  function lum(c) {
    const ch = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * ch(c[0]) + 0.7152 * ch(c[1]) + 0.0722 * ch(c[2]);
  }
  function ratio(a, b) {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  }
  const hex = c => "#" + c.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
  const visible = el => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const s = getComputedStyle(el);
    return s.visibility !== "hidden" && s.display !== "none";
  };
  // Text a sighted reader can't see: visually hidden, transparent, clipped.
  // Walks up the tree once per element, memoized, so big pages stay quick.
  const hiddenMemo = new Map(), opacityMemo = new Map();
  function hiddenUp(n) {
    if (!n || n.nodeType !== 1) return false;
    if (hiddenMemo.has(n)) return hiddenMemo.get(n);
    const s = getComputedStyle(n);
    const h = s.visibility === "hidden" || s.display === "none" || parseFloat(s.opacity) === 0 ||
      (s.clip && s.clip !== "auto") || (s.clipPath && s.clipPath !== "none") || hiddenUp(n.parentElement);
    hiddenMemo.set(n, h);
    return h;
  }
  function opacityUp(n) {
    if (!n || n.nodeType !== 1) return 1;
    if (!opacityMemo.has(n)) opacityMemo.set(n, parseFloat(getComputedStyle(n).opacity) * opacityUp(n.parentElement));
    return opacityMemo.get(n);
  }
  function seen(el) {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && !hiddenUp(el);
  }
  // The canvas: white, or the browser's dark canvas when the page opts in.
  const darkCanvas = matchMedia("(prefers-color-scheme: dark)").matches &&
    /dark/.test(getComputedStyle(document.documentElement).colorScheme);
  const CANVAS = darkCanvas ? [18, 18, 18, 1] : [255, 255, 255, 1];

  // Fill of one element, or "image" when it paints a picture.
  function fillOf(n) {
    if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME|svg)$/.test(n.tagName)) return "image";
    const s = getComputedStyle(n);
    if (s.backgroundImage && s.backgroundImage !== "none") return "image";
    const c = parseColor(s.backgroundColor);
    return c && c[3] > 0 ? c : null;
  }
  // The ground under an element. In normal flow, the ancestors' fills are
  // what's painted beneath it. When the text or an ancestor is positioned
  // (a caption over a photo, a label on a swatch), hit-test what is really
  // under it instead. Hit-testing is slow, so it's kept to those cases.
  function layersOf(chain, el) {
    const layers = [];
    for (const n of chain) {
      const f = fillOf(n);
      if (f === "image") return { image: true, at: n, self: n === el };
      if (f) { layers.push(f); if (f[3] >= 1) break; }
    }
    let g = CANVAS;
    for (let i = layers.length - 1; i >= 0; i--) g = over(layers[i], g);
    return { color: g, opacity: opacityUp(el) };
  }
  let hitTests = 0;
  function groundOf(el) {
    const chain = [];
    let positioned = false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      chain.push(n);
      const f = fillOf(n);
      if (getComputedStyle(n).position !== "static" && n !== document.body && n !== document.documentElement) positioned = true;
      if (f === "image" || (f && f[3] >= 1)) break;
    }
    if (positioned && hitTests < 2000) {
      const r = el.getBoundingClientRect();
      const x = r.left + Math.min(4, r.width / 2), y = r.top + r.height / 2;
      if (x >= 0 && y >= 0 && x < innerWidth && y < innerHeight) {
        hitTests++;
        const stack = document.elementsFromPoint(x, y);
        const i = stack.indexOf(el);
        if (i >= 0) return layersOf(stack.slice(i), el);
      }
    }
    return layersOf(chain, el);
  }
  const ownText = el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) ||
    (el.matches("input[type=submit], input[type=button], input[type=reset]") && el.value);
  const isLarge = s => {
    const px = parseFloat(s.fontSize), w = parseInt(s.fontWeight, 10) || 400;
    return px >= 24 || (px >= 18.66 && w >= 700);
  };

  // ---------- markup ----------
  const lang = document.documentElement.getAttribute("lang");
  if (!lang || !lang.trim()) add("lang", null, "<html> has no lang attribute");

  const vp = document.querySelector('meta[name="viewport"]');
  if (!vp) add("viewport", null, "no viewport meta tag");
  else {
    const c = vp.content.replace(/\s/g, "");
    const ms = c.match(/maximum-scale=([\d.]+)/);
    if (/user-scalable=(no|0)/.test(c) || (ms && parseFloat(ms[1]) < 2))
      add("zoom-locked", vp, vp.content);
  }

  for (const img of document.querySelectorAll("img, input[type=image], area"))
    if (!img.hasAttribute("alt")) add("alt", img, "no alt attribute");
  for (const el of document.querySelectorAll('[role="img"]'))
    if (el.tagName !== "IMG" && !el.getAttribute("aria-label") && !el.getAttribute("aria-labelledby"))
      add("alt", el, 'role="img" with no label');
  // Photos set as CSS backgrounds have no alt at all. A url() fill 64px or
  // larger, not a repeating texture, with no role="img" + label.
  for (const el of document.querySelectorAll("body *")) {
    const s = getComputedStyle(el);
    if (!/url\(/.test(s.backgroundImage) || /\.svg/i.test(s.backgroundImage)) continue;
    if (/^repeat/.test(s.backgroundRepeat) && !/cover|contain/.test(s.backgroundSize)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 64 || r.height < 64) continue;
    if (el.getAttribute("role") === "img" && (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby"))) continue;
    const name = s.backgroundImage.match(/[^/"?]+\.\w+(?=(\?[^"]*)?"?\))/);
    add("alt", el, "photo set as a CSS background (" + (name ? name[0] : "inline image") + ")");
  }

  const FOCUSABLE = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex]:not([tabindex="-1"])';
  const focusables = [...document.querySelectorAll(FOCUSABLE)].filter(e => !e.closest("[inert]"));
  const first = focusables[0];
  if (first) {
    const t = first.tagName === "A" && (first.getAttribute("href") || "").match(/^#(.+)/);
    if (!t || !document.getElementById(decodeURIComponent(t[1])))
      add("skip-link", first, "first Tab stop isn't a skip link");
  }

  // Only the nav bar: the wordmark is the way home and needs no mark.
  const here = u => { try { const x = new URL(u, location.href); return x.origin + x.pathname.replace(/\/(index\.html?)?$/, ""); } catch (e) { return null; } };
  const navLinks = [...new Set(document.querySelectorAll("nav a[href], [role=navigation] a[href]"))];
  if (navLinks.length) {
    const self = here(location.href);
    const toSelf = navLinks.filter(a => here(a.href) === self && !/^#/.test(a.getAttribute("href")));
    for (const a of toSelf) if (!a.hasAttribute("aria-current")) add("aria-current", a, "links to this page, no aria-current");
    if (!toSelf.length && navLinks.length > 1 && !document.querySelector('[aria-current]:not([aria-current="false"])'))
      add("aria-current", null, "no nav link marks where you are", { soft: true });
  }

  // (612) 725-3481, 612-725-3481, 612.725.3481, +1 612 725 3481. Not ISBNs
  // or order numbers: no digit or hyphen just before it.
  const PHONE = /(?<![\d\-])(?:\+1[\s.\-]?(?:\d{3}[\s.\-]\d{3}[\s.\-])|\(\d{3}\)\s?\d{3}[\s.\-]|\d{3}([.\-])\d{3}\1)\d{4}\b/g;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seenPhone = new Set();
  for (let n; (n = walker.nextNode());) {
    const p = n.parentElement;
    if (!p || p.closest("script, style, noscript, code, pre, kbd, samp")) continue;
    for (const m of n.textContent.matchAll(PHONE)) {
      const link = p.closest("a[href]");
      if (link && /^tel:/i.test(link.getAttribute("href"))) continue;
      const key = m[0] + "|" + describe(p);
      if (!seenPhone.has(key)) { seenPhone.add(key); add("tel", p, m[0].trim()); }
    }
  }

  // aria-disabled is the rule's own fix (RULES.md, States and errors), so
  // only the disabled attribute is flagged.
  for (const b of document.querySelectorAll("button[disabled], input[disabled][type=submit], input[disabled][type=button]"))
    add("disabled", b, "disabled attribute");

  // ---------- structure ----------
  const CHROME = "html, body, main, header, footer, nav, button, input[type=submit], input[type=button], hr";
  for (const el of document.querySelectorAll(CHROME)) {
    if (!visible(el)) continue;
    const s = getComputedStyle(el);
    const r = Math.max(...["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"].map(k => parseFloat(s[k]) || 0));
    const h = el.getBoundingClientRect().height;
    const pill = r >= 999 || (/^(BUTTON|INPUT)$/.test(el.tagName) && r >= h / 2 - 1);
    if (r > 0 && !pill) add("radius", el, r + "px");
    if (/gradient\(/.test(s.backgroundImage)) add("gradient", el, s.backgroundImage.slice(0, 60));
  }

  // ---------- contrast ----------
  // Anything under WCAG AA (4.5:1, 3:1 large) fails outright. Between AA
  // and the floor (5:1 for all text, ruled 2026-12-08) is its own finding.
  const pairs = new Map();
  const texts = [...document.querySelectorAll("body *")].filter(el =>
    ownText(el) && !el.closest("script, style, noscript, svg") && seen(el));
  for (const el of texts) {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if ((r.top < 0 || r.bottom > innerHeight) && s.position !== "static") el.scrollIntoView({ block: "start" });
    const fg = parseColor(s.color);
    if (!fg) continue;
    const g = groundOf(el);
    if (g.image) { add("on-image", el, g.self ? "its own background image or gradient" : "text over " + describe(g.at)); continue; }
    const fgFlat = over([fg[0], fg[1], fg[2], fg[3] * g.opacity], g.color);
    const key = hex(fgFlat) + " on " + hex(g.color);
    const p = pairs.get(key) || { ratio: ratio(fgFlat, g.color), fg: hex(fgFlat), bg: hex(g.color), els: [], large: true };
    p.els.push(describe(el));
    p.large = p.large && isLarge(s);   // a pair counts as large only if every use is
    pairs.set(key, p);
  }
  scrollTo(0, 0);
  for (const p of pairs.values()) {
    const wcag = p.large ? 3.0 : 4.5;
    const floor = Math.max(FLOOR, wcag);
    if (p.ratio >= floor) continue;
    const aa = p.ratio < wcag;
    out.push({ check: aa ? "contrast-aa" : "contrast-floor",
      el: p.els[0], measured: p.ratio.toFixed(2) + ":1",
      extra: { fg: p.fg, bg: p.bg, count: p.els.length, more: p.els.slice(1, 4), large: p.large, need: aa ? wcag : floor } });
  }

  for (const el of document.querySelectorAll("input[placeholder], textarea[placeholder]")) {
    if (!visible(el)) continue;
    const ph = parseColor(getComputedStyle(el, "::placeholder").color);
    const g = groundOf(el);
    if (!ph || g.image) continue;
    const flat = over(ph, g.color), r = ratio(flat, g.color);
    const need = Math.max(FLOOR, 4.5);
    if (r < need) add("placeholder", el, r.toFixed(2) + ":1", { fg: hex(flat), bg: hex(g.color), need });
  }

  // ---------- focus ----------
  // :focus-visible only matches when the page has focus. Headless Chromium
  // does; a background tab doesn't, so the check is skipped there.
  if (opts.focus !== false && !document.hasFocus()) add("focus-untested", null, "the page didn't have focus");
  else if (opts.focus !== false) {
    const KEYS = ["outlineStyle", "outlineWidth", "outlineColor", "boxShadow", "borderTopColor", "borderBottomColor", "borderBottomWidth", "backgroundColor", "color", "textDecorationLine"];
    const snap = el => [el, el.parentElement].flatMap(n => n ? [getComputedStyle(n), getComputedStyle(n, "::after"), getComputedStyle(n, "::before")] : [])
      .map(s => KEYS.map(k => s[k]).join("|")).join("/");
    for (const el of focusables.filter(visible).slice(0, opts.focusLimit || 40)) {
      const before = snap(el);
      el.focus({ preventScroll: true, focusVisible: true });
      if (document.activeElement !== el) continue;
      const s = getComputedStyle(el);
      const ring = s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0;
      if (ring && s.outlineStyle === "auto") { /* the browser's own ring: visible, not ours to grade */ }
      else if (ring) {
        const oc = parseColor(s.outlineColor), g = groundOf(el);
        const rr = oc && !g.image ? ratio(over(oc, g.color), g.color) : 99;
        if (parseFloat(s.outlineWidth) < 2 || rr < 3)
          add("focus-weak", el, parseFloat(s.outlineWidth) + "px ring at " + rr.toFixed(2) + ":1");
      } else if (snap(el) === before) add("focus", el, "nothing changes on focus");
      el.blur();
    }
  }

  // ---------- phone: tap targets in the nav bar ----------
  if (innerWidth < 600) {
    for (const a of navLinks) {
      if (!visible(a)) continue;
      const r = a.getBoundingClientRect();
      if (r.height < 44) add("target", a, Math.round(r.width) + "×" + Math.round(r.height) + "px");
    }
  }

  // ---------- candidate rules: only on pages built as rooms ----------
  // Rooms and Dates are "candidate, not shipped". They run on pages that
  // opt in (a picked set on <html>), or everywhere with opts.candidates.
  const room = opts.candidates || !!document.querySelector("html[data-set]");
  if (room) {
    const main = document.querySelector("main");
    const body = main ? [...main.querySelectorAll("p")].filter(p => seen(p) && p.innerText.trim().length > 120) : [];
    if (body.length) {
      const s = getComputedStyle(body[0]);
      const fs = parseFloat(s.fontSize), lh = parseFloat(s.lineHeight);
      if (Math.round(fs) !== 18 || Math.round(lh) !== 30)
        add("body-1830", body[0], Math.round(fs) + "px / " + (isNaN(lh) ? s.lineHeight : Math.round(lh) + "px"));
      // Measure: characters in the longest full line of the longest paragraph.
      const p = body.sort((a, b) => b.innerText.length - a.innerText.length)[0];
      const tn = [...p.childNodes].filter(n => n.nodeType === 3).sort((a, b) => b.length - a.length)[0];
      if (tn && tn.length > 120 && innerWidth >= 1000) { // measure is a desktop check
        const range = document.createRange(), lines = new Map();
        for (let i = 0; i < tn.length; i++) {
          range.setStart(tn, i); range.setEnd(tn, i + 1);
          const rc = range.getClientRects()[0];
          if (rc) lines.set(Math.round(rc.top), (lines.get(Math.round(rc.top)) || 0) + 1);
        }
        const counts = [...lines.values()].slice(0, -1); // the last line is short
        if (counts.length >= 2) {
          const full = Math.max(...counts);
          if (full < 60 || full > 70) add("measure", p, full + " characters a line");
        }
      }
    }
    for (const el of texts)
      if (getComputedStyle(el).hyphens === "auto" && !el.closest("main p")) add("hyphens", el, "hyphens: auto");

    const families = new Set(texts.map(el => getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim()));
    if (families.size > 3) add("families", null, families.size + ": " + [...families].join(", "));

    const times = [...document.querySelectorAll("time")];
    if (!times.length) add("time", null, "no <time> on the page");
    for (const t of times) {
      const d = t.getAttribute("datetime");
      if (!d) add("time", t, "<time> with no datetime");
      else if (!/^\d{4}(-\d{2}){0,2}(T[\d:.]+(Z|[+-]\d{2}:?\d{2})?)?$/.test(d)) add("time", t, 'datetime="' + d + '"');
    }
    const fullText = document.body.innerText;
    // A year: 1800–2099 standing alone, not inside a longer number or a price.
    const years = [...new Set(fullText.match(/(?<![\d.,$#/:\-])(?:1[89]|20)\d{2}(?![\d%:])/g) || [])];
    if (years.length) add("five-digit", null, years.slice(0, 6).join(", "));
    // Dateline: a no-break space before the dot, a plain space after.
    for (const m of fullText.matchAll(/[^\u00a0]·|·\S/g))
      add("dateline-dot", null, '"' + fullText.slice(Math.max(0, m.index - 15), m.index + 16).replace(/\s+/g, " ").trim() + '"');
  }

  return { url: location.href, title: document.title, findings: out };
}
