/* Awadh Hospital Pharmacy — public record (design 4, "Ductus").
 * Small progressive-enhancement script. No libraries, no network calls, no storage.
 * The page is complete without it; this file adds the full-screen menu, the
 * bar that tucks away on scroll, stock/price filtering, print buttons and
 * language switching that keeps the section hash.
 */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) {
    return (ctx || doc).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  };

  /* ---------------------------------------------------------------- menu */

  var toggle = $("[data-nav-toggle]");
  var panel = $("#site-menu");
  var header = $(".site-header");
  var label = $("[data-nav-toggle-text]");

  function setMenu(open, returnFocus) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    panel.classList.toggle("is-open", open);
    root.classList.toggle("menu-open", open);
    if (label) label.textContent = open ? toggle.dataset.labelClose || "Close" : toggle.dataset.labelOpen || "Menu";
    if (header) header.classList.remove("is-hidden");
    if (open) {
      var first = $("a", panel);
      if (first) first.focus({ preventScroll: true });
    } else if (returnFocus) {
      toggle.focus({ preventScroll: true });
    }
  }

  function menuIsOpen() {
    return !!toggle && toggle.getAttribute("aria-expanded") === "true";
  }

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setMenu(!menuIsOpen(), false);
    });

    panel.addEventListener("click", function (event) {
      var link = event.target.closest ? event.target.closest("a") : null;
      if (link && menuIsOpen()) setMenu(false, false);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuIsOpen()) {
        setMenu(false, true);
      }
    });

    var mq = window.matchMedia("(min-width: 961px)");
    var onChange = function (e) {
      if (e.matches && menuIsOpen()) setMenu(false, false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ------------------------------------------------------- bar hides on scroll */

  if (header) {
    var lastY = window.scrollY || 0;
    var ticking = false;
    var updateBar = function () {
      ticking = false;
      if (menuIsOpen()) {
        header.classList.remove("is-hidden");
        return;
      }
      var y = window.scrollY || 0;
      var delta = y - lastY;
      if (y <= 120) {
        header.classList.remove("is-hidden");
      } else if (delta > 8 && y > 200) {
        header.classList.add("is-hidden");
      } else if (delta < -8) {
        header.classList.remove("is-hidden");
      }
      if (Math.abs(delta) > 8) lastY = y;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateBar);
        }
      },
      { passive: true }
    );
    header.addEventListener("focusin", function () {
      header.classList.remove("is-hidden");
    });
  }

  /* ------------------------------------------- language switch keeps hash */

  var KEEP_HASH = /^#(licence|pharmacists|stock|prices|poster|corrections|four|method|why)$/;

  function langLinkHref(href, hash) {
    if (!hash || !KEEP_HASH.test(hash)) return href;
    return href.split("#")[0] + hash;
  }

  var langLinks = $$("[data-lang-link]");
  langLinks.forEach(function (link) {
    var raw = link.getAttribute("href") || "";
    var sync = function () {
      if (!KEEP_HASH.test(location.hash)) return;
      link.setAttribute("href", langLinkHref(raw, location.hash));
    };
    sync();
    window.addEventListener("hashchange", sync);
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
      if (!KEEP_HASH.test(location.hash)) return;
      var target = langLinkHref(raw, location.hash);
      link.setAttribute("href", target);
    });
  });

  /* --------------------------------------------------------------- filters */

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function countText(tpl, shown, total) {
    return String(tpl || "{shown} of {total}").replace("{shown}", shown).replace("{total}", total);
  }

  /* Stock: text search + status tabs + reset + empty state + live count. */
  (function stock() {
    var search = $("[data-stock-search]");
    var body = $("[data-stock-body]");
    if (!search || !body) return;
    var rows = $$("[data-stock-row]", body);
    var total = rows.length;
    var filters = $$("[data-stock-filter]");
    var count = $("[data-stock-count]");
    var empty = $("[data-stock-empty]");
    var reset = $("[data-stock-reset]");
    var state = { q: "", status: "all" };

    function apply() {
      var tokens = norm(state.q).split(" ").filter(Boolean);
      var shown = 0;
      rows.forEach(function (row) {
        var hay = row.getAttribute("data-search") || "";
        var textOk = tokens.every(function (t) {
          return hay.indexOf(t) !== -1;
        });
        var statusOk = state.status === "all" || row.getAttribute("data-status") === state.status;
        var visible = textOk && statusOk;
        row.hidden = !visible;
        if (visible) shown++;
      });
      if (count) count.textContent = countText(count.getAttribute("data-tpl"), shown, total);
      if (empty) empty.hidden = shown !== 0;
      if (reset) reset.hidden = !(state.q.trim() !== "" || state.status !== "all");
    }

    search.addEventListener("input", function () {
      state.q = search.value;
      apply();
    });

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.status = btn.getAttribute("data-stock-filter") || "all";
        filters.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        apply();
      });
    });

    if (reset) {
      reset.addEventListener("click", function () {
        state.q = "";
        state.status = "all";
        search.value = "";
        filters.forEach(function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-stock-filter") === "all" ? "true" : "false");
        });
        apply();
        search.focus();
      });
    }

    apply();
  })();

  /* Price list: text search + reset + empty state + live count. */
  (function prices() {
    var search = $("[data-price-search]");
    var body = $("[data-price-body]");
    if (!search || !body) return;
    var rows = $$("[data-price-row]", body);
    var total = rows.length;
    var count = $("[data-price-count]");
    var empty = $("[data-price-empty]");
    var reset = $("[data-price-reset]");

    function apply() {
      var tokens = norm(search.value).split(" ").filter(Boolean);
      var shown = 0;
      rows.forEach(function (row) {
        var hay = row.getAttribute("data-search") || "";
        var visible = tokens.every(function (t) {
          return hay.indexOf(t) !== -1;
        });
        row.hidden = !visible;
        if (visible) shown++;
      });
      if (count) count.textContent = countText(count.getAttribute("data-tpl"), shown, total);
      if (empty) empty.hidden = shown !== 0;
      if (reset) reset.hidden = tokens.length === 0;
    }

    search.addEventListener("input", apply);

    if (reset) {
      reset.addEventListener("click", function () {
        search.value = "";
        apply();
        search.focus();
      });
    }

    apply();
  })();

  /* Scroll hint for the price table when the table scrolls sideways. */
  (function priceHint() {
    var region = $("[data-price-region]");
    var hint = $("[data-price-hint]");
    if (!region || !hint) return;
    function check() {
      var scrolls = region.scrollWidth > region.clientWidth + 2;
      hint.hidden = !scrolls;
      region.setAttribute("data-scrollable", scrolls ? "true" : "false");
    }
    check();
    window.addEventListener("resize", check, { passive: true });
    if (window.ResizeObserver) {
      try {
        new ResizeObserver(check).observe(region);
      } catch (e) {}
    }
    window.addEventListener("load", check);
  })();

  /* --------------------------------------------------------------- print */

  $$("[data-print]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });
})();
