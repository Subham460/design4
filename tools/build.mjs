#!/usr/bin/env node
/* Static site builder for the Awadh Hospital Pharmacy public record.
 * Design 4 — "Ductus: the tutor's table".
 * Reads assets/js/data.js + tools/i18n.mjs and writes plain HTML pages.
 * Output is committed, so the site itself needs no build step to serve.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { T } from "./i18n.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

/* ------------------------------------------------------------------ data */

const dataSource = fs.readFileSync(path.join(REPO, "assets/js/data.js"), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(dataSource, sandbox);
const D = sandbox.window.PHARMACY_DATA;

const ABS_ORIGIN = D.site.origin + D.site.basePath; // https://subham460.github.io/design4
const PAGE_PATH = {
  record: { en: "pharmacy/", hi: "hi/pharmacy/" },
  order: { en: "order/", hi: "hi/order/" },
  poster: { en: "poster/", hi: "hi/poster/" }
};
const PAGE_FILE = {
  record: { en: "pharmacy/index.html", hi: "hi/pharmacy/index.html" },
  order: { en: "order/index.html", hi: "hi/order/index.html" },
  poster: { en: "poster/index.html", hi: "hi/poster/index.html" }
};

/* Relative prefix from a page back to the repository root (the folder holding
 * index.html and assets/):
 *   /design4/pharmacy/     -> ../      /design4/hi/pharmacy/ -> ../../
 *   /design4/order/        -> ../      /design4/hi/order/    -> ../../
 *   /design4/poster/       -> ../      /design4/hi/poster/   -> ../../ */
const rootFor = (lang) => (lang === "hi" ? "../../" : "../");
const absUrl = (page, lang) => ABS_ORIGIN + "/" + PAGE_PATH[page][lang];

/* --------------------------------------------------------------- helpers */

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const fmt = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
const fill = (tpl, vars) => tpl.replaceAll("{shown}", vars.shown).replaceAll("{total}", vars.total);

/* [[phrase]] in dictionary copy becomes a highlighter stroke (paper/mount only). */
const rich = (s) => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>');

const HI_WEEKDAYS = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
const HI_MONTHS = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"
];

function dateParts(iso, lang) {
  const d = new Date(iso + "T00:00:00Z");
  if (lang === "hi") {
    const weekday = HI_WEEKDAYS[d.getUTCDay()];
    const rest = `${d.getUTCDate()} ${HI_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    return { weekday, rest, full: `${weekday}, ${rest}` };
  }
  const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" }).format(d);
  const rest = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
  return { weekday, rest, full: `${weekday}, ${rest}` };
}
const longDate = (iso, lang) => dateParts(iso, lang).full;
const longDateHtml = (iso, lang) => {
  const p = dateParts(iso, lang);
  return `${esc(p.weekday)}, <span class="hl">${esc(p.rest)}</span>`;
};
function shortDate(iso, lang) {
  const d = new Date(iso + "T00:00:00Z");
  if (lang === "hi") return `${d.getUTCDate()} ${HI_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit", month: "short", year: "numeric", timeZone: "UTC"
  }).format(d);
}
/* INR with two decimals and Indian grouping. Latin digits in both languages so the
 * price table stays consistent with the official identifiers and the rupee glyph. */
const inr = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(n);

const langAttr = (lang) => (lang === "hi" ? "hi" : "en-IN");

/* ------------------------------------------------------------------ icons */

const svgBrand = `<svg class="brand-mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false"><rect x="1" y="1" width="26" height="26" rx="4" fill="#f3ec74" stroke="#1f1d1a" stroke-width="1.6"/><path d="M11.5 7.5h5v4h4v5h-4v4h-5v-4h-4v-5h4z" fill="#1f1d1a"/></svg>`;
const svgPhone = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.2 1.8h2.6l1.1 3.1-1.6 1.2a9.4 9.4 0 0 0 4.6 4.6l1.2-1.6 3.1 1.1v2.6c0 .7-.6 1.3-1.3 1.2C6.4 13.4 2.6 9.6 2 3.1c-.1-.7.5-1.3 1.2-1.3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const svgArrowLong = `<svg class="date-arrow" viewBox="0 0 90 26" aria-hidden="true" focusable="false"><path d="M2 15c18-8 44-9 78-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M68 4c6 4 10 7 12 8-4 1-9 3-14 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const svgPenRule = `<svg class="pen-rule" viewBox="0 0 64 8" aria-hidden="true" focusable="false"><path d="M2 5.5c12-3.4 30-4.4 60-2.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;

/* ------------------------------------------------------- shared fragments */

function langSwitch(lang, page, root, t) {
  const en = root + PAGE_PATH[page].en;
  const hi = root + PAGE_PATH[page].hi;
  return `<div class="lang-switch" role="group" aria-label="${esc(t.langSwitchAria)}">
  <span class="lang-label">${esc(t.langLabel)}</span>
  <a class="lang-link${lang === "en" ? " is-active" : ""}" href="${esc(en)}" hreflang="en" lang="en"${lang === "en" ? ' aria-current="true"' : ""} data-lang-link>${esc(t.langEn)}</a>
  <span class="lang-sep" aria-hidden="true">/</span>
  <a class="lang-link${lang === "hi" ? " is-active" : ""}" href="${esc(hi)}" hreflang="hi" lang="hi"${lang === "hi" ? ' aria-current="true"' : ""} data-lang-link>${esc(t.langHi)}</a>
</div>`;
}

function siteHeader(lang, page, root, t) {
  const rp = (p) => root + PAGE_PATH[p][lang];
  const sec = (id) => (page === "record" ? `#${id}` : `${rp("record")}#${id}`);
  const orderHref = rp("order");
  const navItems = [
    { href: page === "record" ? "#licence" : sec("licence"), label: t.nav.licence },
    { href: sec("pharmacists"), label: t.nav.pharmacists },
    { href: sec("stock"), label: t.nav.stock },
    { href: sec("prices"), label: t.nav.prices },
    { href: sec("poster"), label: t.nav.poster },
    { href: orderHref, label: t.nav.order, page: "order" }
  ];
  const links = navItems
    .map(
      (l, i) =>
        `<li><a class="nav-link" href="${esc(l.href)}"${l.page === page ? ' aria-current="page"' : ""}><span class="nav-no" aria-hidden="true">0${i + 1}</span>${esc(l.label)}</a></li>`
    )
    .join("\n          ");

  return `<a class="skip-link" href="#main">${esc(t.skip)}</a>
<header class="site-header" id="top">
  <div class="bar">
    <a class="brand" href="${esc(rp("record"))}">
      ${svgBrand}
      <span class="brand-name">${esc(D.licence.pharmacyName)}</span>
    </a>
    <div class="nav-panel" id="site-menu">
      <nav class="nav" aria-label="${esc(t.navAria)}">
        <ul class="nav-list">
          ${links}
        </ul>
      </nav>
      <div class="menu-foot">
        <p class="menu-note">${esc(t.menuNote)}</p>
        <a class="menu-phone" href="${esc(D.corrections.phoneHref)}">${esc(D.corrections.phoneDisplay)}</a>
        <p class="menu-order-note">${esc(t.menuOrderNote)}</p>
        <div class="lang-switch menu-lang" role="group" aria-label="${esc(t.langSwitchAria)}">
          <span class="lang-label">${esc(t.langLabel)}</span>
          <a class="lang-link${lang === "en" ? " is-active" : ""}" href="${esc(root + PAGE_PATH[page].en)}" hreflang="en" lang="en"${lang === "en" ? ' aria-current="true"' : ""} data-lang-link>${esc(t.langEn)}</a>
          <span class="lang-sep" aria-hidden="true">/</span>
          <a class="lang-link${lang === "hi" ? " is-active" : ""}" href="${esc(root + PAGE_PATH[page].hi)}" hreflang="hi" lang="hi"${lang === "hi" ? ' aria-current="true"' : ""} data-lang-link>${esc(t.langHi)}</a>
        </div>
      </div>
    </div>
    <div class="bar-side">
      ${langSwitch(lang, page, root, t)}
      <a class="bar-call" href="${esc(D.corrections.phoneHref)}">${svgPhone}<span>${esc(t.headerCall)} · ${esc(D.corrections.phoneDisplay)}</span></a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-menu" data-nav-toggle data-label-open="${esc(t.menuToggle)}" data-label-close="${esc(t.menuClose)}">
        <span class="sr-only" data-nav-toggle-text>${esc(t.menuToggle)}</span>
        <span class="nav-toggle-icon" aria-hidden="true"><span></span><span></span></span>
      </button>
    </div>
  </div>
</header>`;
}

function siteFooter(lang, root, t) {
  const rp = (p, hash = "") => root + PAGE_PATH[p][lang] + hash;
  const sec = (id) => rp("record", `#${id}`);
  const otherLang = lang === "hi" ? "en" : "hi";
  return `<footer class="site-footer on-ink">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand brand--footer" href="${esc(rp("record"))}">
          ${svgBrand}
          <span class="brand-name">${esc(D.licence.pharmacyName)}</span>
        </a>
        <p class="footer-tagline">${esc(t.footerTagline)}</p>
        <p class="footer-trust">${esc(t.footerTrust)}</p>
        <p class="pen-note pen-note--on-ink footer-hand">${esc(t.footerNote)}</p>
      </div>
      <nav class="footer-col" aria-label="${esc(t.footerColRecord)}">
        <p class="footer-head">${esc(t.footerColRecord)}</p>
        <ul>
          <li><a href="${esc(sec("licence"))}">${esc(t.nav.licence)}</a></li>
          <li><a href="${esc(sec("pharmacists"))}">${esc(t.nav.pharmacists)}</a></li>
          <li><a href="${esc(sec("stock"))}">${esc(t.nav.stock)}</a></li>
          <li><a href="${esc(sec("prices"))}">${esc(t.nav.prices)}</a></li>
        </ul>
      </nav>
      <nav class="footer-col" aria-label="${esc(t.footerColResources)}">
        <p class="footer-head">${esc(t.footerColResources)}</p>
        <ul>
          <li><a href="${esc(rp("poster"))}">${esc(t.nav.poster)}</a></li>
          <li><a href="${esc(rp("order"))}">${esc(t.footerOrder)}</a></li>
          <li><a href="${esc(sec("corrections"))}">${esc(t.footerCorrections)}</a></li>
          <li><a href="${esc(root + PAGE_PATH.record[otherLang])}" hreflang="${otherLang}"${otherLang === "hi" ? ' lang="hi"' : ""}>${esc(t.footerLangLink)}</a></li>
        </ul>
      </nav>
      <div class="footer-col footer-contact">
        <p class="footer-head">${esc(t.footerColContact)}</p>
        <ul>
          <li><a class="footer-phone" href="${esc(D.corrections.phoneHref)}">${esc(D.corrections.phoneDisplay)}</a></li>
          <li><span>${esc(D.corrections.hours[lang])}</span></li>
          <li><a href="mailto:${esc(D.corrections.email)}">${esc(D.corrections.email)}</a></li>
        </ul>
      </div>
      <div class="footer-legal">
        <p class="footer-disclosure"><strong>${esc(t.demoBadge)}</strong> — ${esc(t.footerDisclosure)}</p>
        <p class="footer-copy">© 2026 ${esc(fmt(t.footerCopyright, { date: longDate(D.meta.lastReviewed, lang) }))}</p>
      </div>
    </div>
  </div>
</footer>`;
}

function layout({ lang, page, root, title, description, bodyClass = "", main, extraHead = "" }) {
  const t = T[lang];
  const canonical = absUrl(page, lang);
  const hiPreloads =
    lang === "hi"
      ? `\n  <link rel="preload" as="font" type="font/woff2" href="${root}assets/fonts/noto-serif-devanagari-devanagari.woff2" crossorigin>\n  <link rel="preload" as="font" type="font/woff2" href="${root}assets/fonts/noto-sans-devanagari-devanagari.woff2" crossorigin>`
      : "";
  return `<!doctype html>
<html lang="${langAttr(lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#fbf5ec">
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="alternate" hreflang="en-IN" href="${esc(absUrl(page, "en"))}">
  <link rel="alternate" hreflang="hi" href="${esc(absUrl(page, "hi"))}">
  <link rel="alternate" hreflang="x-default" href="${esc(absUrl(page, "en"))}">
  <link rel="icon" type="image/svg+xml" href="${root}assets/img/favicon.svg">
  <link rel="preload" as="font" type="font/woff2" href="${root}assets/fonts/kalnia-latin.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="${root}assets/fonts/miranda-sans-latin.woff2" crossorigin>${hiPreloads}
  <link rel="stylesheet" href="${root}assets/css/fonts.css">
  <link rel="stylesheet" href="${root}assets/css/tokens.css">
  <link rel="stylesheet" href="${root}assets/css/components.css">
  <link rel="stylesheet" href="${root}assets/css/site.css">
  <link rel="stylesheet" href="${root}assets/css/site-pages.css">
  <script data-8b-part="8b">document.documentElement.classList.add('js');</script>
  ${extraHead}
</head>
<body class="${esc(bodyClass)}" data-page="${page}" data-lang="${lang}">
${siteHeader(lang, page, root, t)}
${main}
${siteFooter(lang, root, t)}
<script src="${root}assets/js/data.js" defer></script>
<script src="${root}assets/js/site.js" defer></script>
</body>
</html>
`;
}

/* ---------------------------------------------------------- record page */

const STATUS_TONE = { in: "success", low: "warning", out: "destructive" };

function recordMain(lang, root) {
  const t = T[lang];
  const tEn = T.en;
  const counts = { in: 0, low: 0, out: 0 };
  D.stock.items.forEach((i) => counts[i.status]++);
  const stockTotal = D.stock.items.length;
  const priceTotal = D.prices.rows.length;
  const statusLabel = { in: t.statusIn, low: t.statusLow, out: t.statusOut };
  const lastUpdLong = longDate(D.stock.lastUpdated, lang);
  const nextRefLong = longDate(D.stock.nextRefresh, lang);
  const effectiveLong = longDate(D.prices.effectiveDate, lang);
  const posterHref = root + PAGE_PATH.poster[lang];
  const pdfHref = `${root}assets/downloads/awadh-counter-poster-a4.pdf`;

  const licenceRows = D.licence.numbers
    .map(
      (n) =>
        `<li><span class="licence-form">${esc(n.form)}</span><span class="licence-form-sub">${esc(lang === "hi" ? t.formLabels[n.form] || n.label : n.label)}</span><span class="licence-no">${esc(n.number)}</span></li>`
    )
    .join("\n              ");

  const stats = [
    { n: "03", l: t.statForms, s: t.statFormsSub },
    { n: "02", l: t.statPharmacists, s: t.statPharmacistsSub },
    { n: String(stockTotal), l: t.statStock, s: fmt(t.statStockSub, counts) },
    { n: String(priceTotal), l: t.statPrices, s: fmt(t.statPricesSub, { date: shortDate(D.prices.effectiveDate, lang) }) }
  ]
    .map(
      (s) => `<li class="stat">
          <p class="stat-num">${esc(s.n)}</p>
          <p class="stat-label">${esc(s.l)}</p>
          <p class="stat-sub">${esc(s.s)}</p>
        </li>`
    )
    .join("\n        ");

  const pharmCards = D.pharmacists
    .map((p, i) => {
      const consent = shortDate(p.consentDate, lang);
      return `<article class="tutor ph-card tutor-${i + 1}">
        <figure class="tutor-photo mount ph-figure">
          <img class="ph-photo" src="${root}${esc(p.photo)}" width="720" height="900" loading="lazy" decoding="async" alt="${esc(p.photoAlt[lang])}">
        </figure>
        <div class="tutor-body ph-body">
          <div class="tutor-top">
            <span class="tutor-no" aria-hidden="true">No. 0${i + 1}</span>
            <p class="ph-role tutor-role-chip"><span class="sr-only">${esc(t.roleLabel)}: </span>${esc(p.role[lang])}</p>
          </div>
          <h3 class="ph-name">${esc(p.name)}</h3>
          <dl class="tutor-meta">
            <div>
              <dt>${esc(t.regLabel)}</dt>
              <dd class="ph-reg">${esc(p.registration)}</dd>
            </div>
            <div>
              <dt>${esc(t.consentLabel)}</dt>
              <dd class="ph-consent">${esc(consent)}</dd>
            </div>
          </dl>
          <p class="tutor-photo-note">${esc(t.photoNote)}</p>
        </div>
      </article>`;
    })
    .join("\n      ");

  const stockRows = D.stock.items
    .map((item) => {
      const cat = D.categories[item.category][lang];
      const formText = item.form[lang];
      const sLabel = statusLabel[item.status];
      const search = [item.name, item.form.en, item.form.hi, D.categories[item.category].en, cat, sLabel, tEn.statusIn, tEn.statusLow, tEn.statusOut]
        .join(" ")
        .toLowerCase();
      return `<tr class="stock-row" data-stock-row data-status="${item.status}" data-search="${esc(search)}">
            <td class="cell-medicine"><span class="cell-label">${esc(t.colMedicine)}</span><span class="med-name">${esc(item.name)}</span><span class="med-form">${esc(formText)}</span></td>
            <td class="cell-category"><span class="cell-label">${esc(t.colCategory)}</span><span class="cell-value">${esc(cat)}</span></td>
            <td class="cell-status"><span class="cell-label">${esc(t.colStatus)}</span><span class="badge stock-badge" data-tone="${STATUS_TONE[item.status]}"><span class="status-dot" aria-hidden="true"></span>${esc(sLabel)}</span></td>
          </tr>`;
    })
    .join("\n          ");

  const priceRows = D.prices.rows
    .map((row) => {
      const search = [row.manufacturer, row.brand, row.generic].join(" ").toLowerCase();
      return `<tr class="price-row" data-price-row data-search="${esc(search)}">
            <td class="cell-manufacturer"><span class="cell-label">${esc(t.colManufacturer)}</span><span class="cell-value">${esc(row.manufacturer)}</span></td>
            <td class="cell-brand"><span class="cell-label">${esc(t.colBrand)}</span><span class="brand-value">${esc(row.brand)}</span></td>
            <td class="cell-generic"><span class="cell-label">${esc(t.colGeneric)}</span><span class="cell-value">${esc(row.generic)}</span></td>
            <td class="cell-ptr money"><span class="cell-label">${esc(t.colPtr)}</span><span class="price-value">${inr(row.ptr)}</span></td>
            <td class="cell-ptc money"><span class="cell-label">${esc(t.colPtc)}</span><span class="price-value">${inr(row.ptc)}</span></td>
          </tr>`;
    })
    .join("\n          ");

  const kitLeft = t.kitNotes
    .slice(0, 3)
    .map((b) => `<li>${esc(b)}</li>`)
    .join("\n          ");
  const kitRight = t.kitNotes
    .slice(3)
    .map((b) => `<li>${esc(b)}</li>`)
    .join("\n          ");

  const fourWords = t.fourWords
    .map(
      (w, i) =>
        `<li class="four-item"><a href="${esc(w.href)}"><span class="four-no" aria-hidden="true">0${i + 1}</span><span class="four-word">${esc(w.label)}</span></a></li>`
    )
    .join("\n        ");

  return `<main id="main" tabindex="-1" class="record-main">
  <section class="hero" aria-labelledby="page-title">
    <div class="wrap">
      <div class="hero-top">
        <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.heroKicker)}</p>
        <p class="hero-chips"><span class="chip chip--ghost">${esc(t.heroNoLogin)}</span></p>
      </div>
      <div class="hero-grid">
        <div class="hero-editorial">
          <p class="hero-year" aria-hidden="true"><span class="hl hl--static">2026</span></p>
          <p class="pen-note hero-hand">${esc(t.heroHand)}</p>
          <p class="hero-lede">${esc(t.heroLede)}</p>
          <p class="hero-demo"><span class="badge">${esc(t.demoBadge)}</span><span class="hero-note">${esc(t.heroNote)}</span></p>
          <p class="hero-meta">${esc(t.heroOrderNote)}</p>
        </div>
        <aside class="id-card mount" id="licence" aria-labelledby="licence-title">
          <div class="id-card-in">
            <div class="id-card-head">
              <p class="id-card-kicker" id="licence-title">${esc(t.licenceTitle)}</p>
              <p class="id-card-tag">${esc(t.licenceTag)}</p>
            </div>
            <h1 class="id-name" id="page-title">${esc(D.licence.pharmacyName)}</h1>
            <dl class="id-list">
              <div class="id-row">
                <dt>${esc(t.holderLabel)}</dt>
                <dd class="id-holder">${esc(D.licence.licenceHolder)}</dd>
              </div>
              <div class="id-row">
                <dt>${esc(t.numbersLabel)}</dt>
                <dd>
                  <ul class="licence-list">
              ${licenceRows}
                  </ul>
                </dd>
              </div>
              <div class="id-row">
                <dt>${esc(t.premisesLabel)}</dt>
                <dd class="id-address">${D.licence.addressLines.map(esc).join("<br>")}</dd>
              </div>
            </dl>
            <p class="id-foot"><span class="id-foot-dot" aria-hidden="true"></span>${esc(t.idFoot)}<span class="id-foot-tag">${esc(t.demoTag)}</span></p>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <section class="scene" id="why" aria-labelledby="statement-title">
    <div class="scene-sticky">
      <div class="wrap scene-wrap">
        <figure class="scene-photo mount">
          <div class="scene-photo-crop">
            <img src="${root}assets/img/pharmacy-counter.webp" width="1600" height="1200" loading="lazy" decoding="async" alt="${esc(t.heroPhotoAlt)}">
          </div>
          <figcaption class="scene-cap"><span class="pen-note">${esc(t.heroHand)}</span><span class="scene-cap-meta">${esc(t.photoNote)}</span></figcaption>
        </figure>
        <div class="statement on-ink" aria-labelledby="statement-title">
          <p class="kicker kicker--ink"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.statementKicker)}</p>
          <h2 id="statement-title">${esc(t.statementTitlePre)}<span class="statement-title-accent">${esc(t.statementTitleAccent)}</span></h2>
          <p class="statement-lede">${esc(t.statementLede)}</p>
          <blockquote class="statement-quote">
            <p>${esc(t.statementQuote)}</p>
            <cite>${esc(t.statementQuoteCite)}</cite>
          </blockquote>
          <ul class="statement-stats">
        ${stats}
          </ul>
          <div class="statement-foot">
            <a class="btn btn--yellow" href="${root}${PAGE_PATH.order[lang]}">${esc(t.statementCta)}</a>
            <span class="pen-note pen-note--on-ink">${esc(t.statementHand)}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="method section" id="method" aria-labelledby="method-title">
    <div class="wrap method-wrap">
      <p class="kicker kicker--center"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.methodKicker)}</p>
      <h2 class="method-title" id="method-title">${esc(t.methodTitlePre)}<span class="hl">${esc(t.methodTitleHl)}</span></h2>
      <p class="method-lead">${rich(t.methodLead)}</p>
      <p class="pen-note method-sign">${esc(t.methodSign)}</p>
    </div>
  </section>

  <section class="section" id="pharmacists" aria-labelledby="pharmacists-title">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.tutorKicker)}</p>
          <h2 id="pharmacists-title" class="rise">${esc(t.tutorTitlePre)}<span class="hl">${esc(t.tutorTitleHl)}</span></h2>
        </div>
        <div class="section-head-side">
          <p class="section-intro">${esc(t.tutorIntro)}</p>
          <p class="pen-note tutor-hand">${esc(t.tutorHand)}</p>
        </div>
      </header>
      <div class="tutor-grid">
      ${pharmCards}
      </div>
    </div>
  </section>

  <section class="stock section section--xl section--grid" id="stock" aria-labelledby="stock-title">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.stockKicker)}</p>
          <h2 id="stock-title" class="rise">${esc(t.stockTitlePre)}<span class="hl">${esc(t.stockTitleHl)}</span></h2>
        </div>
        <div class="section-head-side">
          <p class="section-intro">${esc(t.stockIntro)}</p>
          <p class="pen-note stock-hand">${esc(t.stockHand)}</p>
        </div>
      </header>
      <div class="stock-dates">
        <div class="date-item">
          <p class="date-label meta">${esc(t.lastUpdated)}</p>
          <p class="date-value">${longDateHtml(D.stock.lastUpdated, lang)}</p>
        </div>
        ${svgArrowLong}
        <div class="date-item">
          <p class="date-label meta">${esc(t.nextRefresh)}</p>
          <p class="date-value">${longDateHtml(D.stock.nextRefresh, lang)}</p>
          <p class="date-note">${esc(t.cadence)}</p>
        </div>
      </div>
      <div class="indicative">
        <p class="indicative-text">${esc(t.indicativeLead)} <strong>${esc(t.indicativeStrong)}</strong> ${esc(t.indicativeTail)}</p>
        <a class="indicative-phone" href="${esc(D.corrections.phoneHref)}">${esc(D.corrections.phoneDisplay)}</a>
      </div>
      <div class="toolbar" data-stock-toolbar>
        <div class="field">
          <label class="field-label" for="stock-search">${esc(t.stockSearchLabel)}</label>
          <input class="input" id="stock-search" type="search" inputmode="search" autocomplete="off" placeholder="${esc(t.stockSearchPlaceholder)}" data-stock-search>
        </div>
        <div class="tabs stock-tabs" role="group" aria-label="${esc(t.stockSearchLabel)}">
          <button class="tab" type="button" data-stock-filter="all" aria-pressed="true">${esc(t.filterAll)} <span class="tab-count">${stockTotal}</span></button>
          <button class="tab" type="button" data-stock-filter="in" aria-pressed="false">${esc(t.statusIn)} <span class="tab-count">${counts.in}</span></button>
          <button class="tab" type="button" data-stock-filter="low" aria-pressed="false">${esc(t.statusLow)} <span class="tab-count">${counts.low}</span></button>
          <button class="tab" type="button" data-stock-filter="out" aria-pressed="false">${esc(t.statusOut)} <span class="tab-count">${counts.out}</span></button>
        </div>
      </div>
      <div class="result-row">
        <p class="result-count" role="status" aria-live="polite" data-stock-count data-tpl="${esc(t.stockCountTpl)}">${esc(fill(t.stockCountTpl, { shown: stockTotal, total: stockTotal }))}</p>
        <button class="btn btn--ghost" type="button" data-stock-reset hidden>${esc(t.clear)}</button>
      </div>
      <div class="ledger table-scroll stock-table-wrap">
        <table class="table stock-table" aria-describedby="stock-demo">
          <caption class="sr-only">${esc(t.stockTitlePre)}${esc(t.stockTitleHl)} — ${esc(t.lastUpdated)} ${esc(lastUpdLong)}</caption>
          <thead>
            <tr><th scope="col">${esc(t.colMedicine)}</th><th scope="col">${esc(t.colCategory)}</th><th scope="col">${esc(t.colStatus)}</th></tr>
          </thead>
          <tbody data-stock-body>
          ${stockRows}
          </tbody>
        </table>
      </div>
      <div class="empty-state" data-stock-empty hidden>
        <p class="empty-title">${esc(t.stockEmpty)}</p>
      </div>
      <p class="demo-note" id="stock-demo">${esc(fmt(t.stockDemo, { date: lastUpdLong }))}</p>
    </div>
  </section>

  <section class="prices section section--xl section--grid" id="prices" aria-labelledby="prices-title">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.priceKicker)}</p>
          <h2 id="prices-title" class="rise">${esc(t.priceTitlePre)}<span class="hl">${esc(t.priceTitleHl)}</span>${esc(t.priceTitlePost)}</h2>
        </div>
        <div class="section-head-side">
          <p class="section-intro">${esc(t.priceIntro)}</p>
          <p class="pen-note price-hand">${esc(t.priceHand)}</p>
        </div>
      </header>
      <div class="date-band-single">
        <div class="date-item">
          <p class="date-label meta">${esc(t.effectiveLabel)}</p>
          <p class="date-value">${longDateHtml(D.prices.effectiveDate, lang)}</p>
        </div>
        <p class="date-note">${esc(t.priceNote)}</p>
      </div>
      <div class="defs">
        <div class="def sheet def-ptr">
          <div class="def-band" aria-hidden="true"></div>
          <p class="def-acronym" aria-hidden="true">PTR</p>
          <p class="def-term">${esc(t.ptrTerm)}</p>
          <p class="def-text">${esc(t.ptrDef)}</p>
          <p class="pen-note def-hand">${esc(t.ptrHand)}</p>
        </div>
        <div class="def sheet def-ptc">
          <div class="def-band" aria-hidden="true"></div>
          <p class="def-acronym" aria-hidden="true">PTC</p>
          <p class="def-term">${esc(t.ptcTerm)}</p>
          <p class="def-text">${esc(t.ptcDef)}</p>
          <p class="pen-note def-hand">${esc(t.ptcHand)}</p>
        </div>
      </div>
      <div class="toolbar price-toolbar" data-price-toolbar>
        <div class="field">
          <label class="field-label" for="price-search">${esc(t.priceSearchLabel)}</label>
          <input class="input" id="price-search" type="search" inputmode="search" autocomplete="off" placeholder="${esc(t.priceSearchPlaceholder)}" data-price-search>
        </div>
      </div>
      <div class="result-row">
        <p class="result-count" role="status" aria-live="polite" data-price-count data-tpl="${esc(t.priceCountTpl)}">${esc(fill(t.priceCountTpl, { shown: priceTotal, total: priceTotal }))}</p>
        <button class="btn btn--ghost" type="button" data-price-reset hidden>${esc(t.clear)}</button>
      </div>
      <p class="scroll-hint" data-price-hint hidden>${esc(t.priceScrollHint)}</p>
      <div class="price-sheet">
        <div class="table-scroll price-table-wrap" role="region" aria-label="${esc(t.priceScrollLabel)}" tabindex="0" data-price-region>
          <table class="table price-table">
            <caption class="sr-only">${esc(fmt(t.priceCaption, { date: longDate(D.prices.effectiveDate, lang) }))}</caption>
            <thead>
              <tr>
                <th scope="col">${esc(t.colManufacturer)}</th>
                <th scope="col">${esc(t.colBrand)}</th>
                <th scope="col">${esc(t.colGeneric)}</th>
                <th scope="col">${esc(t.colPtr)}</th>
                <th scope="col">${esc(t.colPtc)}</th>
              </tr>
            </thead>
            <tbody data-price-body>
          ${priceRows}
            </tbody>
          </table>
        </div>
      </div>
      <div class="empty-state" data-price-empty hidden>
        <p class="empty-title">${esc(t.priceEmpty)}</p>
      </div>
      <p class="demo-note">${esc(t.priceDemo)}</p>
    </div>
  </section>

  <section class="four section" id="four" aria-labelledby="four-title">
    <div class="wrap four-wrap">
      <p class="kicker kicker--center"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.fourKicker)}</p>
      <h2 class="sr-only" id="four-title">${esc(t.fourTitleSr)}</h2>
      <ul class="four-list">
        ${fourWords}
      </ul>
      <p class="pen-note four-note">${esc(t.fourNote)}</p>
    </div>
  </section>

  <section class="kit section section--xl section--grid" id="poster" aria-labelledby="poster-title">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.posterKicker)}</p>
          <h2 id="poster-title" class="rise">${esc(t.posterTitlePre)}<span class="hl">${esc(t.posterTitleHl)}</span></h2>
        </div>
        <div class="section-head-side">
          <p class="section-intro">${esc(t.posterIntro)}</p>
        </div>
      </header>
      <div class="kit-grid">
        <ul class="kit-notes kit-notes-left">
          ${kitLeft}
        </ul>
        <figure class="kit-poster">
          <a class="poster-preview-link mount" href="${esc(posterHref)}" aria-label="${esc(t.posterOpen)}">
            <img class="poster-preview" src="${root}assets/img/poster-preview.webp" width="794" height="1123" loading="lazy" decoding="async" alt="${esc(t.posterAlt)}">
          </a>
          <figcaption class="poster-figcaption">${esc(t.posterCaption)}</figcaption>
        </figure>
        <div class="kit-side">
          <ul class="kit-notes kit-notes-right">
            ${kitRight}
          </ul>
          <div class="btn-row">
            <a class="btn" href="${esc(posterHref)}">${esc(t.posterOpen)}</a>
            <a class="btn btn--line" href="${esc(pdfHref)}" type="application/pdf">${esc(t.posterBtnPdf)}</a>
          </div>
          <p class="qr-links">
            <a class="link" href="${root}assets/img/qr-pharmacy.png" download>${esc(t.posterQrPng)}</a>
            <span aria-hidden="true">·</span>
            <a class="link" href="${root}assets/img/qr-pharmacy.svg" download>${esc(t.posterQrSvg)}</a>
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="corrections section on-ink" id="corrections" aria-labelledby="corrections-title">
    <div class="wrap">
      <div class="corr-card">
        <div class="corr-fan" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        <div class="corr-grid">
          <div class="corr-copy">
            <p class="kicker kicker--ink"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.corrKicker)}</p>
            <h2 id="corrections-title">${esc(t.corrTitlePre)}<span class="corr-accent">${esc(t.corrTitleAccent)}</span></h2>
            <p class="corr-intro">${esc(t.corrIntro)}</p>
          </div>
          <div class="corr-contact">
            <p class="corr-label meta">${esc(t.corrPhoneLabel)}</p>
            <a class="corrections-phone" href="${esc(D.corrections.phoneHref)}">${esc(D.corrections.phoneDisplay)}</a>
            <p class="corrections-hours"><span class="meta">${esc(t.corrHoursLabel)}</span> ${esc(D.corrections.hours[lang])}</p>
            <a class="btn btn--yellow" href="${esc(D.corrections.phoneHref)}">${esc(t.corrCall)} — ${esc(D.corrections.phoneDisplay)}</a>
            <p class="corr-demo demo-note">${esc(t.corrDemo)}</p>
          </div>
        </div>
        <div class="corr-details">
          <div class="detail">
            <span class="detail-mark" aria-hidden="true"></span>
            <p class="detail-label meta">${esc(t.detailCallLabel)}</p>
            <p class="detail-value"><a href="${esc(D.corrections.phoneHref)}">${esc(D.corrections.phoneDisplay)}</a></p>
            <p class="detail-sub">${esc(t.detailCallSub)}</p>
          </div>
          <div class="detail">
            <span class="detail-mark" aria-hidden="true"></span>
            <p class="detail-label meta">${esc(t.detailHoursLabel)}</p>
            <p class="detail-value">${esc(t.detailHoursValue)}</p>
            <p class="detail-sub">${esc(t.detailHoursSub)}</p>
          </div>
          <div class="detail">
            <span class="detail-mark" aria-hidden="true"></span>
            <p class="detail-label meta">${esc(t.detailWrittenLabel)}</p>
            <p class="detail-value"><a href="mailto:${esc(D.corrections.email)}">${esc(D.corrections.email)}</a></p>
            <p class="detail-sub">${esc(t.detailWrittenSub)}</p>
          </div>
          <div class="detail">
            <span class="detail-mark" aria-hidden="true"></span>
            <p class="detail-label meta">${esc(t.detailTravelLabel)}</p>
            <p class="detail-value">${esc(t.detailTravelValue)}</p>
            <p class="detail-sub">${esc(t.detailTravelSub)}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="order-promo section" aria-labelledby="order-promo-title">
    <div class="wrap order-promo-grid">
      <blockquote class="promo-quote mount">
        <p class="promo-quote-mark" aria-hidden="true">“</p>
        <p class="promo-quote-text">${esc(t.orderQuote)}</p>
        <footer class="promo-quote-cite">${esc(t.orderQuoteCite)}</footer>
      </blockquote>
      <div class="promo-copy">
        <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.orderKicker)}</p>
        <h2 id="order-promo-title" class="rise">${esc(t.orderTitle)}</h2>
        <p class="section-intro">${esc(t.orderIntro)}</p>
        <div class="btn-row">
          <a class="btn" href="${root}${PAGE_PATH.order[lang]}">${esc(t.orderBtn)}</a>
        </div>
        <p class="promo-note">${esc(t.orderNote)}</p>
      </div>
    </div>
  </section>
</main>`;
}

/* ----------------------------------------------------------- order page */

function orderTranscriptHtml() {
  return `<div class="transcript-meta">
  <p><strong>Source:</strong> Copy supplied by the project owner.</p>
  <p><strong>Letter No.:</strong> F.S.D.A./A.K./2026-27/838 (number handwritten)</p>
  <p><strong>Date:</strong> 01/10/2026</p>
</div>
<hr class="rule">
<h2 class="transcript-office">Office of the Commissioner, Food Safety and Drug Administration, Uttar Pradesh (U.P.), Lucknow</h2>
<p class="transcript-letterhead"><strong>Letter No.:</strong> F.S.D.A./A.K./2026-27/838 (number handwritten)<br><strong>Date:</strong> 01/10/2026</p>
<h3 class="transcript-order" id="dpco-25">ORDER</h3>
<p class="transcript-lead">Paragraph 25 of the Drug Price Control Order (DPCO), 2013 provides that:</p>
<blockquote class="transcript-quote"><p>“Every retailer and dealer shall display the price list, as furnished by the manufacturer or importer, at a conspicuous place on the premises where he carries on business, so that it is easily accessible to any person wishing to see or know it.”</p></blockquote>
<p>The above provision of the DPCO applies to all pharmacies, including hospital pharmacies.</p>
<p>The facts found during enforcement action taken by UPFSDA in recent months make it clear that licensed firms are not taking the action required under this provision. It has come to light during inspection/enforcement that drug manufacturers, marketers and stockists give heavy discounts to pharmacies located in various hospitals and sell medicines to them at rates far below the Maximum Retail Price (MRP), but no benefit of this discount reaches patients. The MRP of many medicines has been found to be several multiples of their purchase price, and pharmacies sell medicines to patients at prices far higher than their own purchase price.</p>
<p>Such a wide gap between the purchase price of medicines and their MRP/selling price also gives rise to the apprehension that the medicines may be counterfeit/spurious.</p>
<p>It is noteworthy that the Hon'ble Supreme Court has also taken cognizance of these facts in W.P.(C) No. 717/2026, Sanjay Kulshreshtha vs. Union of India, and other cases.</p>
<p>In view of the above facts, and in exercise of the powers conferred by Sections 18(B), 22(1)(cca) and 22(1)(d) of the Drugs and Cosmetics Act, 1940, all pharmacy licence holders located in the State are hereby directed as follows:</p>
<ol class="order-list" id="directions">
  <li id="direction-1">
    <p>It shall be mandatory for every pharmacy (Retail) to set up a public website and display the following information on it:</p>
    <ul class="order-sublist">
      <li>Licence details (name of the pharmacy, licence number, name of the licence holder and address of the licensed premises).</li>
      <li>Details of the pharmacist appointed by the pharmacy (firm/hospital): name, registration number and photograph.</li>
      <li>Stock details (weekly).</li>
    </ul>
  </li>
  <li id="direction-2"><p>The above information shall be updated regularly.</p></li>
  <li id="direction-3">
    <p>Pharmacies operating within hospital premises, or operated for hospital in-patients, where patients have no practical alternative for buying medicines/medical devices/nutraceuticals, must display their price list on the website in the following format:</p>
    <div class="table-scroll order-table-wrap" role="region" aria-label="Prescribed format for the hospital pharmacy price list" tabindex="0">
      <table class="table order-table">
        <caption class="sr-only">Prescribed format for the hospital pharmacy price list</caption>
        <thead>
          <tr>
            <th scope="col">Manufacturer name</th>
            <th scope="col">Brand name</th>
            <th scope="col">Generic drug name</th>
            <th scope="col">PTR: Price to Retail (Hospital)</th>
            <th scope="col">PTC: Price to Consumer</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
        </tbody>
      </table>
    </div>
    <ol class="order-alpha" type="a">
      <li>“Price to Retail” means the rate at which the hospital pharmacy purchases medicines from the manufacturer/marketer.</li>
      <li>“Price to Consumer” means the price fixed by the hospital pharmacy for sale to the patient.</li>
    </ol>
  </li>
  <li id="direction-4"><p>It shall be mandatory for all pharmacies to prominently display the website URL at their counter and to make it available to customers through an app, QR code, etc.</p></li>
</ol>
<p>UPFSDA is issuing the above directions in the wider public interest, keeping in view the uninterrupted supply of safe and quality medicines. This is not a price control order; it is based on self-disclosure of necessary information by pharmacies in the public interest.</p>
<p class="transcript-sign"><em>(Signature mark)</em><br><strong>(Dr. Roshan Jacob)</strong><br>Commissioner</p>
<hr class="rule">
<p><strong>Letter No.:</strong> F.S.D.A./A.K./2026-27/ <em>(number left blank)</em>, of even date.</p>
<p><strong>Copy forwarded to the following for information and necessary action:</strong></p>
<ol class="order-list order-copies">
  <li>Secretary, Food Safety and Drug Administration, U.P., Lucknow.</li>
  <li>All Divisional Commissioners, U.P.</li>
  <li>Additional Commissioner (Administration), Food Safety and Drug Administration, U.P., Lucknow.</li>
  <li>All District Magistrates, U.P.</li>
  <li>Deputy Commissioner (Drugs), Food Safety and Drug Administration, U.P., Lucknow.</li>
  <li>All Assistant Commissioners (Drugs), Office of the Divisional Commissioner, Food Safety and Drug Administration, U.P.</li>
  <li>All Drug Inspectors, Office of the District Magistrate, Food Safety and Drug Administration, U.P., with the direction to ensure that a copy of the said order reaches all pharmacies in their area of work.</li>
  <li>All Chemist &amp; Drugist Associations, U.P.</li>
  <li>Guard file.</li>
</ol>
<p class="transcript-sign"><em>(Signature mark)</em><br><strong>(Dr. Roshan Jacob)</strong><br>Commissioner</p>`;
}

function orderMain(lang, root) {
  const t = T[lang];
  const firstStop = t.orderRefNote.indexOf(". ");
  const orderNoteTitle = firstStop === -1 ? t.orderRefNote : t.orderRefNote.slice(0, firstStop + 1);
  const orderNoteBody = firstStop === -1 ? "" : t.orderRefNote.slice(firstStop + 2);
  const mapRows = t.orderMapRows
    .map(
      (r) => `<tr>
            <td><span class="cell-label">${esc(t.orderMapColOrder)}</span>${esc(r.provision)}</td>
            <td><span class="cell-label">${esc(t.orderMapColWhere)}</span><a class="link" href="${esc(root + (lang === "hi" ? r.href.replace(/^pharmacy\//, "hi/pharmacy/") : r.href))}">${esc(r.where)}</a></td>
          </tr>`
    )
    .join("\n          ");
  const tocItems = [
    { href: "#dpco-25", label: t.orderToc[0] },
    { href: "#direction-1", label: t.orderToc[1] },
    { href: "#direction-2", label: t.orderToc[2] },
    { href: "#direction-3", label: t.orderToc[3] },
    { href: "#direction-4", label: t.orderToc[4] }
  ];
  const toc = tocItems
    .map((i, idx) => `<li><a class="link" href="${esc(i.href)}"><span class="toc-no" aria-hidden="true">0${idx + 1}</span>${esc(i.label)}</a></li>`)
    .join("\n          ");

  return `<main id="main" tabindex="-1" class="order-page">
  <div class="order-print-head" aria-hidden="true">
    <p class="order-print-brand">${esc(D.licence.pharmacyName)}</p>
    <p class="order-print-meta">${esc(t.orderPrintHeader)} · ${esc(D.site.canonicalRecordUrl)}</p>
  </div>
  <section class="page-head">
    <div class="wrap page-head-inner">
      <div class="page-head-copy">
        <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.orderPageKicker)}</p>
        <h1 class="page-title">${esc(t.orderPageH1Pre)}<span class="hl hl--static">${esc(t.orderPageH1Hl)}</span></h1>
        <p class="page-sub">${esc(t.orderPageSub)}</p>
      </div>
      <div class="page-head-actions no-print">
        <button class="btn" type="button" data-print>${esc(t.orderPrint)}</button>
        <a class="btn btn--line" href="${root}${PAGE_PATH.record[lang]}">${esc(t.orderBack)}</a>
      </div>
    </div>
  </section>

  <section class="order-body">
    <div class="wrap order-grid">
      <aside class="order-aside no-print">
        <div class="callout callout-note">
          <p class="callout-title">${esc(orderNoteTitle)}</p>
          <p>${esc(orderNoteBody)}</p>
        </div>
        <nav class="order-toc" aria-label="${esc(t.orderMapTitle)}">
          <p class="order-toc-head">${esc(t.orderTocTitle)}</p>
          <ol>
          ${toc}
          </ol>
        </nav>
      </aside>

      <div class="order-main">
        <section class="transcript" aria-labelledby="transcript-label">
          <header class="transcript-head no-print">
            <p class="kicker" id="transcript-label"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.orderTranscriptLabel)}</p>
            <p class="transcript-note">${esc(t.orderTranscriptNote)}</p>
          </header>
          <div class="transcript-paper mount"${lang === "hi" ? ' lang="en"' : ""}>
            <div class="transcript-inner">
            ${orderTranscriptHtml()}
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>

  <section class="section order-map no-print" aria-labelledby="map-title">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.orderMapKicker)}</p>
          <h2 id="map-title">${esc(t.orderMapTitle)}</h2>
        </div>
        <div class="section-head-side">
          <p class="section-intro">${esc(t.orderMapIntro)}</p>
        </div>
      </header>
      <div class="map-sheet">
        <table class="table map-table">
          <caption class="sr-only">${esc(t.orderMapTitle)}</caption>
          <thead>
            <tr><th scope="col">${esc(t.orderMapColOrder)}</th><th scope="col">${esc(t.orderMapColWhere)}</th></tr>
          </thead>
          <tbody>
          ${mapRows}
          </tbody>
        </table>
      </div>
      <p class="demo-note">${esc(t.orderFooterNote)}</p>
    </div>
  </section>
</main>`;
}

/* ----------------------------------------------------------- poster page */

function splitUrl(url) {
  const m = /^(https?:\/\/[^/]+)(\/[^/]+)?(\/.*)$/.exec(url);
  return m ? [m[1], m[2] || "", m[3]] : [url, "", ""];
}

function posterArticle(root, lang) {
  const splits = splitUrl(D.site.canonicalRecordUrl);
  const qrAlt =
    lang === "hi"
      ? `सार्वजनिक रिकॉर्ड ${D.site.canonicalRecordUrl} तक ले जाने वाला QR कोड`
      : `QR code linking to the public record at ${D.site.canonicalRecordUrl}`;
  const licences = D.licence.numbers
    .map((n) => `<li><span class="poster-lic-form">${esc(n.form)}</span><span class="poster-lic-no">${esc(n.number)}</span></li>`)
    .join("\n        ");
  return `<article class="poster" id="counter-poster" aria-label="Counter poster for ${esc(D.licence.pharmacyName)}">
  <header class="poster-head">
    <div class="poster-brand">
      <p class="poster-kicker">Public record · <span lang="hi">सार्वजनिक रिकॉर्ड</span></p>
      <p class="poster-name">${esc(D.licence.pharmacyName)}</p>
      <p class="poster-loc">Gomti Nagar, Lucknow · Uttar Pradesh 226010</p>
    </div>
    <div class="poster-stamp">
      <span>Demonstration record</span>
      <span lang="hi">प्रदर्शन रिकॉर्ड</span>
      <span class="poster-stamp-sub">Sample data · <span lang="hi">नमूना डेटा</span></span>
    </div>
  </header>
  <div class="poster-rule" aria-hidden="true"></div>
  <section class="poster-hero">
    <h1 class="poster-headline">Know your <span class="hl hl--static">medicines</span>.</h1>
    <p class="poster-headline-hi" lang="hi">अपनी दवाइयाँ जानिए।</p>
    <p class="poster-sub">What this pharmacy must publish — and how to check it.</p>
    <p class="poster-sub-hi" lang="hi">यह फार्मेसी क्या प्रकाशित करती है — और उसे कैसे देखें।</p>
  </section>
  <section class="poster-main">
    <div class="poster-main-left">
      <p class="poster-label">Read the full public record · <span lang="hi">पूरा सार्वजनिक रिकॉर्ड पढ़ें</span></p>
      <p class="poster-url" aria-label="${esc(D.site.canonicalRecordUrl)}"><span class="poster-url-proto">https://</span><span class="poster-url-host">${esc(splits[0].replace(/^https?:\/\//, ""))}</span><span class="poster-url-path hl hl--static">${esc(splits[1] + splits[2])}</span></p>
      <p class="poster-url-note">No login. No app. Open in any browser.<br><span lang="hi">लॉगिन नहीं। ऐप नहीं। किसी भी ब्राउज़र में खोलें।</span></p>
      <p class="poster-label poster-label-checks">What you can check · <span lang="hi">आप क्या देख सकते हैं</span></p>
      <ol class="poster-checks">
        <li><span class="poster-check-no">01</span><span><strong>Licence holder, premises &amp; Forms 20, 21, 20F</strong><span class="poster-hi" lang="hi">लाइसेंस धारक, परिसर और फॉर्म 20, 21, 20F</span></span></li>
        <li><span class="poster-check-no">02</span><span><strong>Appointed pharmacists &amp; council registrations</strong><span class="poster-hi" lang="hi">नियुक्त फार्मासिस्ट और परिषद पंजीकरण</span></span></li>
        <li><span class="poster-check-no">03</span><span><strong>Weekly stock, updated every Monday</strong><span class="poster-hi" lang="hi">साप्ताहिक स्टॉक, हर सोमवार अद्यतन</span></span></li>
        <li><span class="poster-check-no">04</span><span><strong>Hospital price list: manufacturer, brand, generic, PTR &amp; PTC</strong><span class="poster-hi" lang="hi">अस्पताल मूल्य सूची: निर्माता, ब्रांड, जेनेरिक, PTR और PTC</span></span></li>
      </ol>
    </div>
    <div class="poster-qr">
      <div class="poster-qr-frame">
        <img src="${root}assets/img/qr-pharmacy.svg" width="480" height="480" alt="${esc(qrAlt)}">
      </div>
      <p class="poster-qr-cap">Scan with your phone camera</p>
      <p class="poster-qr-cap poster-hi" lang="hi">फोन के कैमरे से स्कैन करें</p>
    </div>
  </section>
  <section class="poster-details">
    <div class="poster-col poster-col-lic">
      <p class="poster-label">Licence holder · <span lang="hi">लाइसेंस धारक</span></p>
      <p class="poster-holder">${esc(D.licence.licenceHolder)}</p>
      <p class="poster-label poster-label-lic">Licence numbers · <span lang="hi">लाइसेंस नंबर</span></p>
      <ul class="poster-licences">
        ${licences}
      </ul>
    </div>
    <div class="poster-col poster-col-address">
      <p class="poster-label">Licensed premises · <span lang="hi">लाइसेंस प्राप्त परिसर</span></p>
      <p class="poster-address">${D.licence.addressLines.map(esc).join(" ")}</p>
    </div>
    <div class="poster-col poster-col-contact">
      <p class="poster-label">Corrections &amp; stock confirmation · <span lang="hi">सुधार और स्टॉक की पुष्टि</span></p>
      <p class="poster-phone"><a class="poster-phone-link" href="${esc(D.corrections.phoneHref)}"><span class="hl hl--static">${esc(D.corrections.phoneDisplay)}</span></a></p>
      <p class="poster-hours">${esc(D.corrections.hours.en)}</p>
      <p class="poster-hours" lang="hi">${esc(D.corrections.hours.hi)}</p>
      <p class="poster-contact-note">Call to confirm stock before travelling, or to report a wrong detail.<br><span lang="hi">यात्रा से पहले स्टॉक की पुष्टि करें, या गलत विवरण की सूचना दें।</span></p>
    </div>
  </section>
  <section class="poster-update" aria-label="Update dates">
    <p><span class="poster-update-k">Last updated · <span lang="hi">अंतिम बार अपडेट</span></span><span class="poster-update-v">${esc(longDate(D.stock.lastUpdated, "en"))}</span></p>
    <p><span class="poster-update-k">Next update · <span lang="hi">अगला अपडेट</span></span><span class="poster-update-v">${esc(longDate(D.stock.nextRefresh, "en"))}</span></p>
    <p><span class="poster-update-k">Effective · <span lang="hi">प्रभावी</span></span><span class="poster-update-v">${esc(shortDate(D.prices.effectiveDate, "en"))}</span></p>
  </section>
  <footer class="poster-foot">
    <p class="poster-legal"><strong>Demonstration record · Fictional pharmacy · Sample data.</strong> Not affiliated with the Government of Uttar Pradesh. <span lang="hi">प्रदर्शन रिकॉर्ड · काल्पनिक फार्मेसी · नमूना डेटा। उत्तर प्रदेश सरकार से कोई संबंध नहीं।</span></p>
    <p class="poster-version">Effective ${esc(shortDate(D.prices.effectiveDate, "en"))} · v${esc(D.meta.version)}<br><span lang="hi">प्रभावी ${esc(shortDate(D.prices.effectiveDate, "hi"))}</span></p>
  </footer>
</article>`;
}

function posterMain(lang, root) {
  const t = T[lang];
  const otherLang = lang === "en" ? "hi" : "en";
  return `<main id="main" tabindex="-1" class="poster-page">
  <div class="poster-toolbar no-print">
    <div class="wrap poster-toolbar-inner">
      <div class="poster-toolbar-copy">
        <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(t.posterToolbarKicker)}</p>
        <p class="poster-toolbar-title">${esc(t.posterToolbarTitlePre)}<span class="hl hl--static">${esc(t.posterToolbarTitleHl)}</span></p>
        <p class="poster-toolbar-note">${esc(t.posterToolbarNote)}</p>
        <p class="pen-note poster-toolbar-hand">${esc(t.posterToolbarHand)}</p>
      </div>
      <div class="poster-toolbar-actions">
        <button class="btn" type="button" data-print>${esc(t.posterBtnPrint)}</button>
        <a class="btn btn--line" href="${root}assets/downloads/awadh-counter-poster-a4.pdf" type="application/pdf">${esc(t.posterBtnPdf)}</a>
        <a class="btn btn--line" href="${root}${PAGE_PATH.record[lang]}">${esc(t.orderBack)}</a>
      </div>
    </div>
  </div>
  <div class="poster-stage">
    ${posterArticle(root, lang)}
  </div>
  <div class="poster-footnote no-print">
    <div class="wrap">
      <div class="poster-footnote-row">
        <p>${esc(t.posterFootnoteEn)}</p>
        <p lang="hi">${esc(t.posterFootnoteHi)}</p>
        <p class="poster-footnote-links">
          <a class="link" href="${root}assets/img/qr-pharmacy.png" download>${esc(t.posterQrPng)}</a>
          <span aria-hidden="true">·</span>
          <a class="link" href="${root}assets/img/qr-pharmacy.svg" download>${esc(t.posterQrSvg)}</a>
          <span aria-hidden="true">·</span>
          <a class="link" href="${root}${PAGE_PATH.poster[otherLang]}" hreflang="${otherLang}"${otherLang === "hi" ? ' lang="hi"' : ""}>${otherLang === "hi" ? "हिंदी पृष्ठ" : "English page"}</a>
        </p>
      </div>
    </div>
  </div>
</main>`;
}

/* ----------------------------------------------------------- root + 404 */

function rootRedirect() {
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Awadh Hospital Pharmacy — Public Record</title>
  <meta name="description" content="Public pharmacy record of Awadh Hospital Pharmacy, Gomti Nagar, Lucknow: licence, pharmacists, weekly stock and hospital price list.">
  <meta http-equiv="refresh" content="0; url=pharmacy/">
  <link rel="canonical" href="${esc(absUrl("record", "en"))}">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <style>
    body { margin: 0; background: #fbf5ec; color: #1f1d1a; font-family: Georgia, "Times New Roman", serif; display: grid; place-items: center; min-height: 100vh; text-align: center; padding: 24px; }
    a { color: #1f1d1a; text-decoration-color: #b8321e; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  </style>
</head>
<body>
  <main>
    <p>Opening the public record of Awadh Hospital Pharmacy…</p>
    <p><a href="pharmacy/">Continue to the public record</a></p>
  </main>
  <script>location.replace("pharmacy/");</script>
</body>
</html>
`;
}

function notFoundPage() {
  const t = T.en;
  /* Self-contained on purpose: a 404 can be served at any URL depth, so this page
   * carries inline Ductus colours instead of shared stylesheets or relative paths. */
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.notFoundTitle)} | Awadh Hospital Pharmacy</title>
  <meta name="description" content="${esc(t.notFoundText)}">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#fbf5ec">
  <meta name="robots" content="noindex">
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 32px 20px;
      background-color: #fbf5ec;
      background-image: linear-gradient(rgba(31, 29, 26, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 29, 26, 0.055) 1px, transparent 1px);
      background-size: 56px 56px;
      color: #1f1d1a;
      font-family: "Miranda Sans", "Helvetica Neue", Arial, sans-serif;
      font-size: 17px;
      line-height: 1.55;
    }
    main { width: 100%; max-width: 620px; }
    .sheet { background: #fffdf8; border: 1px solid rgba(31, 29, 26, 0.14); padding: 10px; }
    .sheet-in { border: 1px solid rgba(31, 29, 26, 0.14); padding: clamp(22px, 5vw, 44px); }
    .kicker {
      margin: 0 0 14px;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: #635d55;
    }
    .kicker::before { content: ""; display: inline-block; width: 20px; height: 2px; margin-right: 10px; vertical-align: middle; background: #b8321e; transform: rotate(-8deg); border-radius: 2px; }
    .code { margin: 0; font-family: "Kalnia", Georgia, "Times New Roman", serif; font-size: clamp(72px, 20vw, 132px); font-weight: 300; line-height: 1; letter-spacing: -0.03em; }
    .code span { background-image: linear-gradient(180deg, transparent 44%, #f3ec74 44%, #f3ec74 92%, transparent 92%); padding: 0 0.06em; }
    h1 {
      margin: 10px 0 12px;
      font-family: "Kalnia", Georgia, "Times New Roman", serif;
      font-size: clamp(32px, 6vw, 48px);
      line-height: 1.06;
      letter-spacing: -0.02em;
      font-weight: 400;
    }
    p { margin: 0 0 22px; color: #635d55; }
    a.btn {
      display: inline-block;
      padding: 12px 24px;
      border-radius: 999px;
      background: #1f1d1a;
      color: #fbf5ec;
      font-size: 15px;
      font-weight: 600;
      text-decoration: none;
    }
    a.btn:hover { background: #b8321e; }
    a.btn:focus-visible { outline: 3px solid #b8321e; outline-offset: 3px; }
    .alt { margin: 18px 0 0; font-size: 15px; color: #635d55; }
    .alt a { color: #1f1d1a; font-weight: 600; text-decoration-color: #b8321e; text-decoration-thickness: 2px; text-underline-offset: 4px; }
    .foot {
      margin: 30px 0 0;
      padding-top: 16px;
      border-top: 1px solid rgba(31, 29, 26, 0.14);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.01em;
      color: #635d55;
    }
  </style>
</head>
<body>
  <main id="main" tabindex="-1">
    <div class="sheet">
      <div class="sheet-in">
        <p class="kicker">404 · ${esc(D.licence.pharmacyName)}</p>
        <p class="code" aria-hidden="true"><span>404</span></p>
        <h1>${esc(t.notFoundTitle)}</h1>
        <p>${esc(t.notFoundText)}</p>
        <p><a class="btn" href="${esc(D.site.canonicalRecordUrl)}">${esc(t.notFoundBtn)}</a></p>
        <p class="alt"><a href="${esc(D.site.canonicalRecordUrl.replace(/pharmacy\/$/, "hi/pharmacy/"))}" hreflang="hi" lang="hi">सार्वजनिक रिकॉर्ड हिंदी में देखें</a></p>
        <p class="foot">Demonstration record · sample data · not affiliated with the Government of Uttar Pradesh</p>
      </div>
    </div>
  </main>
</body>
</html>
`;
}

/* --------------------------------------------------------------- writing */

function write(rel, content) {
  const file = path.join(REPO, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log("write", rel, `(${(content.length / 1024).toFixed(1)} kB)`);
}

for (const lang of ["en", "hi"]) {
  const t = T[lang];
  const root = rootFor(lang);

  write(
    PAGE_FILE.record[lang],
    layout({
      lang,
      page: "record",
      root,
      title:
        lang === "hi"
          ? "Awadh Hospital Pharmacy — सार्वजनिक रिकॉर्ड, लखनऊ"
          : "Awadh Hospital Pharmacy — Public Record, Lucknow",
      description:
        lang === "hi"
          ? "Awadh Hospital Pharmacy (अवध हॉस्पिटल फार्मेसी), गोमती नगर, लखनऊ का सार्वजनिक फार्मेसी रिकॉर्ड: लाइसेंस विवरण, नियुक्त फार्मासिस्ट, साप्ताहिक स्टॉक और अस्पताल दवा मूल्य सूची। लॉगिन की आवश्यकता नहीं।"
          : "Public pharmacy record of Awadh Hospital Pharmacy, Gomti Nagar, Lucknow: licence details, appointed pharmacists, weekly stock and the hospital medicine price list. No login required.",
      bodyClass: "record-page",
      main: recordMain(lang, root)
    })
  );

  write(
    PAGE_FILE.order[lang],
    layout({
      lang,
      page: "order",
      root,
      title: t.orderPageTitle,
      description: t.orderPageDesc,
      bodyClass: "order-transcript-page",
      main: orderMain(lang, root)
    })
  );

  write(
    PAGE_FILE.poster[lang],
    layout({
      lang,
      page: "poster",
      root,
      title: t.posterPageTitle,
      description: t.posterPageDesc,
      bodyClass: "poster-body",
      main: posterMain(lang, root)
    })
  );
}

write("index.html", rootRedirect());
write("404.html", notFoundPage());

console.log("Build complete.");
