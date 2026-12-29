import { SITE_CONFIG } from "../config/site.js";

const NAV_ITEMS = [
  { href: "/index.html", label: "Overview", key: "home" },
  { href: "/research.html", label: "Research", key: "research" },
  { href: "/academy.html", label: "Academy", key: "academy" },
  { href: "/calculators.html", label: "Calculators", key: "calculators" },
  { href: "/about.html", label: "About", key: "about" },
  { href: "/compliance.html", label: "Compliance", key: "compliance" },
];

const AUTO_CLOSE_MS = 3000;

export function initLayout(activePage) {
  const { brand, regulatory, vintushtech: vt } = SITE_CONFIG;

  const headerHost = document.getElementById("site-header");
  const stripHost = document.getElementById("site-strip");
  if (stripHost) {
    stripHost.remove();
  }

  if (headerHost) {
    const navLinksHtml = NAV_ITEMS.map(
      (n) => `<a href="${n.href}" class="${n.key === activePage ? "is-active" : ""}">${n.label}</a>`
    ).join("");

    headerHost.innerHTML = `
      <div class="top-chrome">
        <div
          class="demo-strip is-counting"
          id="demo-disclaimer-strip"
          role="region"
          aria-label="Demo website disclaimer"
        >
          <div class="container demo-strip-inner">
            <p class="demo-strip-text">
              <strong>Demo Website -</strong> Visual demonstration created by
              <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer">vintushtech</a>.
              All content, data, services, and representations are illustrative and should not be considered real or authoritative.
            </p>
            <div class="demo-strip-actions">
              <a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" class="demo-strip-cta">Build This for Your Firm &rarr;</a>
              <span class="demo-strip-timer" id="demo-strip-timer" aria-hidden="true">3s</span>
              <button type="button" class="demo-strip-close" id="demo-disclaimer-close" aria-label="Close disclaimer">&times;</button>
            </div>
          </div>
          <div class="demo-strip-progress" aria-hidden="true"></div>
        </div>

        <header class="site-header">
          <div class="container header-inner">
            <div class="brand-lockup">
              <a
                href="${vt.homeUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="brand-logo-link"
                title="Built by vintushtech"
                aria-label="Visit vintushtech (opens in new tab)"
              >
                <img src="${vt.logoUrl}" alt="vintushtech logo" width="32" height="32" class="brand-logo-img" />
              </a>
              <a href="/index.html" class="brand-text">
                <span class="brand-name">${brand.name}</span>
                <span class="brand-sub">Demo by vintushtech</span>
              </a>
            </div>

            <nav class="nav-desktop" aria-label="Primary Navigation">
              ${navLinksHtml}
            </nav>

            <div class="header-controls">
              <button
                type="button"
                class="disclaimer-toggle-btn"
                id="demo-disclaimer-toggle"
                aria-expanded="true"
                aria-controls="demo-disclaimer-strip"
                title="Hide or re-open demo disclaimer"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" stroke-linecap="round" />
                </svg>
                <span class="disclaimer-label-text">Disclaimer</span>
              </button>
              <div class="control-group" role="group" aria-label="Text size">
                <button type="button" class="control-btn" data-font-btn="sm" aria-pressed="false">A-</button>
                <button type="button" class="control-btn" data-font-btn="md" aria-pressed="true">A</button>
                <button type="button" class="control-btn" data-font-btn="lg" aria-pressed="false">A+</button>
              </div>
              <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Toggle color theme">DARK</button>
              <a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm header-cta">Work With Us</a>
              <button
                type="button"
                class="mobile-menu-btn"
                id="mobile-menu-btn"
                aria-expanded="false"
                aria-controls="mobile-drawer"
                aria-label="Open menu"
              >
                &#9776;
              </button>
            </div>
          </div>

          <div class="mobile-drawer" id="mobile-drawer">
            <div class="container">
              <nav class="mobile-drawer-links" aria-label="Mobile Navigation">
                ${navLinksHtml}
                <a href="/contact.html" class="${activePage === "contact" ? "is-active" : ""}">Demo Enquiry Form</a>
              </nav>
              <div class="mobile-drawer-controls">
                <button type="button" class="disclaimer-toggle-btn" id="mobile-disclaimer-btn">View Disclaimer</button>
                <div class="control-group" role="group" aria-label="Text size">
                  <button type="button" class="control-btn" data-font-btn="sm" aria-pressed="false">A-</button>
                  <button type="button" class="control-btn" data-font-btn="md" aria-pressed="true">A</button>
                  <button type="button" class="control-btn" data-font-btn="lg" aria-pressed="false">A+</button>
                </div>
                <button type="button" class="theme-toggle" id="theme-toggle-mobile" aria-label="Toggle color theme">DARK</button>
              </div>
              <div class="mobile-drawer-ctas">
                <a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Work With Us &rarr;</a>
                <a href="${vt.demosUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">All Live Demos</a>
              </div>
            </div>
          </div>
        </header>
      </div>
    `;
  }

  const footerHost = document.getElementById("site-footer");
  if (footerHost) {
    const servicesFooterLinks = vt.services
      .map(
        (s) =>
          `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.num} · ${s.title}</a></li>`
      )
      .join("");

    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-lockup" style="margin-bottom:0.85rem">
                <a
                  href="${vt.homeUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="brand-logo-link"
                  title="Built by vintushtech"
                  aria-label="Visit vintushtech (opens in new tab)"
                >
                  <img src="${vt.logoUrl}" alt="vintushtech logo" width="32" height="32" class="brand-logo-img" />
                </a>
                <div class="brand-text">
                  <span class="brand-name" style="color:#ffffff">${brand.name}</span>
                  <span class="brand-sub" style="color:#a8b1bf">Demo built by vintushtech</span>
                </div>
              </div>
              <p style="font-size:0.84rem; color:var(--text-on-ink-muted); margin:0 0 0.85rem; max-width:34ch">
                ${brand.tagline}. Showcasing clean research layouts, risk calculators, and statutory disclosures.
              </p>
              <div class="tabular" style="font-size:0.72rem; color:#93c5fd">
                Demo SEBI: ${regulatory.sebiRegNo} &middot; BSE: ${regulatory.bseEnlistmentNo}
              </div>
            </div>

            <div>
              <h4 class="footer-heading">Demo Pages</h4>
              <ul class="footer-links">
                <li><a href="/index.html">Overview</a></li>
                <li><a href="/research.html">Research Desk</a></li>
                <li><a href="/academy.html">Academy</a></li>
                <li><a href="/calculators.html">Calculators</a></li>
                <li><a href="/about.html">About &amp; Pricing</a></li>
                <li><a href="/contact.html">Demo Enquiry Form</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">vintushtech Services</h4>
              <ul class="footer-links">
                ${servicesFooterLinks}
                <li><a href="${vt.demosUrl}" target="_blank" rel="noopener noreferrer" style="color:#93c5fd; font-weight:600">All Live Demos &rarr;</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Regulatory &amp; Actions</h4>
              <ul class="footer-links">
                <li><a href="/compliance.html#particulars">Registration Particulars</a></li>
                <li><a href="/compliance.html#complaints">Complaints Ledger (Demo)</a></li>
                <li><a href="/compliance.html#mitc">MITC &amp; Investor Charter</a></li>
                <li><a href="${regulatory.scoresUrl}" target="_blank" rel="noopener noreferrer">SEBI SCORES Portal</a></li>
                <li><a href="${regulatory.odrUrl}" target="_blank" rel="noopener noreferrer">Smart ODR Portal</a></li>
                <li><button type="button" class="footer-disclaimer-btn" id="footer-disclaimer-btn">View Demo Disclaimer</button></li>
                <li><a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer" style="color:#93c5fd; font-weight:600">Book Call &rarr;</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-demo-disclaimer">
            <strong>Demo Website -</strong> This is a visual demonstration created by
            <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer"><strong>vintushtech</strong> (https://vintushtech.com/)</a>.
            All content, data, services, and representations are illustrative and should not be considered real or authoritative.
          </div>

          <div class="footer-disclaimer">
            <strong>Illustrative Risk Notice:</strong> Investments in securities markets are subject to market risks. Registration with SEBI, enlistment with BSE, and NISM certification do not guarantee performance or assure returns. All figures and research memos shown here are sample placeholders.
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 ${brand.name} (Demo). Created by <a href="${vt.homeUrl}" target="_blank" rel="noopener noreferrer">vintushtech</a>.</span>
            <span><a href="${vt.demosUrl}" target="_blank" rel="noopener noreferrer">All Live Demos</a> &middot; <a href="${vt.contactUrl}" target="_blank" rel="noopener noreferrer">Work With Us &rarr;</a></span>
          </div>
        </div>
      </footer>
    `;
  }

  initDisclaimerControls();
  initThemeControls();
  initFontControls();
  initMobileDrawer();
}

function initDisclaimerControls() {
  const strip = document.getElementById("demo-disclaimer-strip");
  const toggleBtn = document.getElementById("demo-disclaimer-toggle");
  const closeBtn = document.getElementById("demo-disclaimer-close");
  const timerBadge = document.getElementById("demo-strip-timer");
  const mobileBtn = document.getElementById("mobile-disclaimer-btn");
  const footerBtn = document.getElementById("footer-disclaimer-btn");

  if (!strip || !toggleBtn) return;

  let closeTimeout = null;
  let tickInterval = null;
  let remainingSec = AUTO_CLOSE_MS / 1000;
  let pausedForFocus = false;
  let expiredWhileFocused = false;

  const clearTimers = () => {
    if (closeTimeout) {
      window.clearTimeout(closeTimeout);
      closeTimeout = null;
    }
    if (tickInterval) {
      window.clearInterval(tickInterval);
      tickInterval = null;
    }
  };

  const setExpandedState = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Hide demo disclaimer" : "View demo disclaimer");
    toggleBtn.setAttribute("title", isOpen ? "Hide demo disclaimer" : "View demo disclaimer");
    if (isOpen) {
      strip.classList.remove("is-collapsed");
      strip.removeAttribute("inert");
      strip.setAttribute("aria-hidden", "false");
    } else {
      strip.classList.add("is-collapsed");
      strip.classList.remove("is-counting");
      strip.setAttribute("inert", "");
      strip.setAttribute("aria-hidden", "true");
      if (timerBadge) timerBadge.hidden = true;
    }
  };

  const closeDisclaimer = () => {
    clearTimers();
    expiredWhileFocused = false;
    setExpandedState(false);
  };

  const openDisclaimer = (autoClose = false) => {
    clearTimers();
    expiredWhileFocused = false;
    setExpandedState(true);

    if (autoClose) {
      remainingSec = AUTO_CLOSE_MS / 1000;
      if (timerBadge) {
        timerBadge.textContent = `${remainingSec}s`;
        timerBadge.hidden = false;
      }
      strip.classList.remove("is-counting");
      void strip.offsetWidth;
      strip.classList.add("is-counting");

      tickInterval = window.setInterval(() => {
        remainingSec = Math.max(0, remainingSec - 1);
        if (timerBadge && remainingSec > 0) {
          timerBadge.textContent = `${remainingSec}s`;
        }
      }, 1000);

      closeTimeout = window.setTimeout(() => {
        if (pausedForFocus) {
          expiredWhileFocused = true;
          clearTimers();
          strip.classList.remove("is-counting");
          if (timerBadge) timerBadge.hidden = true;
          return;
        }
        closeDisclaimer();
      }, AUTO_CLOSE_MS);
    } else {
      strip.classList.remove("is-counting");
      if (timerBadge) timerBadge.hidden = true;
    }
  };

  strip.addEventListener("focusin", () => {
    pausedForFocus = true;
  });

  strip.addEventListener("focusout", (e) => {
    if (!strip.contains(e.relatedTarget)) {
      pausedForFocus = false;
      if (expiredWhileFocused) {
        closeDisclaimer();
      }
    }
  });

  closeBtn?.addEventListener("click", closeDisclaimer);

  toggleBtn.addEventListener("click", () => {
    const isClosed = strip.classList.contains("is-collapsed");
    if (isClosed) {
      openDisclaimer(false);
    } else {
      closeDisclaimer();
    }
  });

  mobileBtn?.addEventListener("click", () => {
    const drawer = document.getElementById("mobile-drawer");
    const menuBtn = document.getElementById("mobile-menu-btn");
    drawer?.classList.remove("is-open");
    menuBtn?.setAttribute("aria-expanded", "false");
    openDisclaimer(false);
  });

  footerBtn?.addEventListener("click", () => {
    openDisclaimer(false);
  });

  openDisclaimer(true);
}

function initThemeControls() {
  const html = document.documentElement;
  const themeBtns = [
    document.getElementById("theme-toggle"),
    document.getElementById("theme-toggle-mobile"),
  ].filter(Boolean);

  const applyTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    themeBtns.forEach((btn) => {
      btn.textContent = theme === "dark" ? "LIGHT" : "DARK";
    });
  };

  const savedTheme = localStorage.getItem("kaveri-theme") || "light";
  applyTheme(savedTheme);

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("kaveri-theme", next);
      applyTheme(next);
    });
  });
}

function initFontControls() {
  const html = document.documentElement;
  const fontBtns = document.querySelectorAll("[data-font-btn]");
  const savedSize = localStorage.getItem("kaveri-font") || "md";

  const applySize = (size) => {
    html.setAttribute("data-font-size", size);
    fontBtns.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.getAttribute("data-font-btn") === size))
    );
  };

  applySize(savedSize);

  fontBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.getAttribute("data-font-btn");
      localStorage.setItem("kaveri-font", size);
      applySize(size);
    });
  });
}

function initMobileDrawer() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener("click", () => {
    const open = drawer.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      drawer.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}
