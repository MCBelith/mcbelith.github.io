/* ==========================================================================
   Silver Glass — portable runtime include loader
   Injects the shared header/footer partials client-side so navigation lives in
   one place. Reads two globals set by each page in <head>:
     window.SITE_ROOT    relative path back to the site root ("", "../", ...)
     window.PAGE_SECTION  the current section, for active-nav highlighting
   Because it uses fetch(), always serve the site over HTTP when testing.
   ========================================================================== */
(function () {
  "use strict";

  var ROOT = typeof window.SITE_ROOT === "string" ? window.SITE_ROOT : "";
  var SECTION = window.PAGE_SECTION || "";

  /**
   * Fetches a partial, substitutes the {{ROOT}} token, and injects it into a
   * mount point by id. Returns a promise resolving once injected (or skipped).
   */
  function inject(mountId, partialPath) {
    var mount = document.getElementById(mountId);
    if (!mount) {
      return Promise.resolve();
    }
    return fetch(ROOT + partialPath)
      .then(function (res) {
        if (!res.ok) {
          throw new Error("Failed to load " + partialPath + " (" + res.status + ")");
        }
        return res.text();
      })
      .then(function (html) {
        mount.innerHTML = html.split("{{ROOT}}").join(ROOT);
      })
      .catch(function (err) {
        // Fail quietly but leave a console trace for local debugging.
        if (window.console) {
          console.error(err);
        }
      });
  }

  /** Highlights the active nav link and wires the mobile menu toggle. */
  function wireHeader() {
    var links = document.querySelectorAll(".nav__link[data-section]");
    links.forEach(function (link) {
      if (link.getAttribute("data-section") === SECTION) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });

    var toggle = document.querySelector(".nav__toggle");
    var menu = document.getElementById("nav-links");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      // Collapse the menu after following a link on mobile.
      menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /** Stamps the current year into any [data-year] element in the footer. */
  function stampYear() {
    var year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  /** Injects a self-contained SVG favicon (silver glass "M" tile). */
  function injectFavicon() {
    if (document.querySelector('link[rel="icon"]')) {
      return;
    }
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<rect width="64" height="64" rx="14" fill="#eef1f6"/>' +
      '<rect x="6" y="6" width="52" height="52" rx="11" fill="#ffffff" opacity="0.7"/>' +
      '<text x="32" y="44" font-family="Segoe UI,Arial,sans-serif" font-size="38" font-weight="800"' +
      ' text-anchor="middle" fill="#3f5872">M</text></svg>';
    var link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = "data:image/svg+xml," + encodeURIComponent(svg);
    document.head.appendChild(link);
  }

  function boot() {
    injectFavicon();
    Promise.all([
      inject("site-header", "partials/header.html").then(wireHeader),
      inject("site-footer", "partials/footer.html").then(stampYear)
    ]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
