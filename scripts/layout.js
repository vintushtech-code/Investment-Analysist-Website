import { SITE_CONFIG } from "../config/site.js";

const NAV_ITEMS = [
  { href: "./index.html", label: "Overview", key: "home" },
  { href: "./research.html", label: "Research Desk", key: "research" },
  { href: "./academy.html", label: "Academy", key: "academy" },
  { href: "./calculators.html", label: "Calculators", key: "calculators" },
  { href: "./about.html", label: "About & Process", key: "about" },
  { href: "./compliance.html", label: "Compliance", key: "compliance" },
];

export function initLayout(activePage) {
  const { brand, regulatory, contact, complaintsSummary } = SITE_CONFIG;

  const stripHost = document.getElementById("site-strip");
  if (stripHost) {
    stripHost.innerHTML = `
      <div class="compliance-strip" role="region" aria-label="Regulatory and Complaints Summary">
        <div class="container compliance-strip-inner">
          <div class="strip-left">
            <span class="strip-tag">SEBI RA · ${regulatory.sebiRegNo}</span>
            <span>Complaints (${complaintsSummary.monthLabel}): Pending <strong>${complaintsSummary.pendingAtStart}</strong> · Received <strong>${complaintsSummary.received}</strong> · Resolved <strong>${complaintsSummary.resolved}</strong> · Pending <strong>${complaintsSummary.pendingAtEnd}</strong></span>
          </div>
          <a href="./compliance.html#complaints" class="strip-link">Full Complaints Ledger &rarr;</a>
        </div>
      </div>
    `;
  }

  const headerHost = document.getElementById("site-header");
  if (headerHost) {
    const navLinksHtml = NAV_ITEMS.map(
      (n) =>
        `<a href="${n.href}" class="${n.key === activePage ? "is-active" : ""}">${n.label}</a>`
    ).join("");

    headerHost.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="./index.html" class="brand-lockup">
            <span class="brand-mark" aria-hidden="true">K</span>
            <span class="brand-name">${brand.name}</span>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            ${navLinksHtml}
          </nav>

          <div class="header-controls">
            <div class="control-group" role="group" aria-label="Text size">
              <button type="button" class="control-btn" data-font-btn="sm" aria-pressed="false">A-</button>
              <button type="button" class="control-btn" data-font-btn="md" aria-pressed="true">A</button>
              <button type="button" class="control-btn" data-font-btn="lg" aria-pressed="false">A+</button>
            </div>
            <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Switch theme">
              OBSIDIAN
            </button>
            <a href="./contact.html" class="btn btn-primary btn-sm header-cta">Start Enquiry</a>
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
              <a href="./contact.html" class="${activePage === "contact" ? "is-active" : ""}">Contact &amp; Enquiry</a>
            </nav>
          </div>
        </div>
      </header>
    `;
  }

  const footerHost = document.getElementById("site-footer");
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-name" style="color:#ffffff; margin-bottom:0.65rem">${brand.name}</div>
              <p style="font-size:0.86rem; color:var(--text-on-ink-muted); margin:0 0 1rem">
                ${brand.tagline}. Fee-only, conflict-free institutional equity coverage governed by SEBI Research Analyst Regulations.
              </p>
              <div class="tabular" style="font-size:0.74rem; color:#93c5fd">
                SEBI Reg. No: ${regulatory.sebiRegNo} &middot; BSE Enlistment: ${regulatory.bseEnlistmentNo}
              </div>
            </div>

            <div>
              <h4 class="footer-heading">Platform</h4>
              <ul class="footer-links">
                <li><a href="./index.html">Executive Overview</a></li>
                <li><a href="./research.html">Equity Research Desk</a></li>
                <li><a href="./academy.html">Kaveri Academy</a></li>
                <li><a href="./calculators.html">Analytical Calculators</a></li>
                <li><a href="./about.html">Philosophy &amp; Process</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Regulatory &amp; Legal</h4>
              <ul class="footer-links">
                <li><a href="./compliance.html#particulars">Registration Particulars</a></li>
                <li><a href="./compliance.html#complaints">Monthly Complaints Ledger</a></li>
                <li><a href="./compliance.html#mitc">MITC &amp; Investor Charter</a></li>
                <li><a href="${regulatory.scoresUrl}" target="_blank" rel="noopener noreferrer">SEBI SCORES Portal</a></li>
                <li><a href="${regulatory.odrUrl}" target="_blank" rel="noopener noreferrer">Smart ODR Portal</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Desk &amp; Grievance</h4>
              <ul class="footer-links">
                <li><a href="mailto:${contact.email}">${contact.email}</a></li>
                <li><a href="mailto:${contact.grievanceEmail}">Grievance: ${contact.grievanceEmail}</a></li>
                <li><a href="tel:${contact.phone.replace(/\s+/g, "")}">${contact.phone}</a></li>
                <li>${brand.city}</li>
                <li><a href="./contact.html" style="color:#93c5fd; text-decoration:underline">Submit Onboarding Enquiry &rarr;</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-disclaimer">
            <strong>Standard Warning &amp; Disclosure:</strong> Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, enlistment as Research Analyst with BSE, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. All content on this website is strictly for informational and educational purposes and does not constitute personalized investment advice without formal KRA KYC and MITC consent.
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 ${brand.name}. All rights reserved.</span>
            <span>Fee-Only &middot; Zero Broker Commissions &middot; ${brand.city}</span>
          </div>
        </div>
      </footer>
    `;
  }

  // Theme Toggle
  const html = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("kaveri-theme") || "light";
  html.setAttribute("data-theme", savedTheme);
  if (themeBtn) {
    themeBtn.textContent = savedTheme === "dark" ? "PAPER" : "OBSIDIAN";
    themeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("kaveri-theme", next);
      themeBtn.textContent = next === "dark" ? "PAPER" : "OBSIDIAN";
    });
  }

  // Font Size Toggle
  const savedSize = localStorage.getItem("kaveri-font") || "md";
  html.setAttribute("data-font-size", savedSize);
  document.querySelectorAll("[data-font-btn]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-font-btn") === savedSize));
    btn.addEventListener("click", () => {
      const size = btn.getAttribute("data-font-btn");
      html.setAttribute("data-font-size", size);
      localStorage.setItem("kaveri-font", size);
      document.querySelectorAll("[data-font-btn]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
    });
  });

  // Mobile Menu Drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }
}
