/* ==========================================================================
   BoxFitCalc Centralized Monetization & Partnership Configuration
   --------------------------------------------------------------------------
   HOW TO ACTIVATE REVENUE:
   1. Affiliate Links: Join Amazon seller & logistics affiliate programs
      (Helium 10, Sellerboard, Jungle Scout, Freightos, Payoneer, Wise)
      and replace each `url` below with your personal affiliate tracking URL.
   2. Direct Sponsorship: Set `sponsor.enabled = true` and fill in the sponsor
      copy & link when a freight forwarder or agency books the top/inline slot.
   3. Google AdSense: Once approved, paste your Publisher ID (e.g. "ca-pub-xxx")
      into `adsense.clientId` and slot IDs below. When empty, no ugly
      placeholder boxes are displayed.
   ========================================================================== */
window.BOXFIT_MONETIZE = {
  contactEmail: "contact@boxfitcalc.com",
  adsense: {
    clientId: "",
    topSlot: ""
  },
  sponsor: {
    enabled: false,
    badge: "Partner Spotlight",
    title: "Looking for DDP Air & Sea Freight Quotes to Amazon FBA?",
    text: "Compare vetted forwarders and lock transparent per-kg & CBM rates.",
    cta: "Get Free Quote",
    url: "mailto:contact@boxfitcalc.com?subject=BoxFitCalc%20Sponsorship%20Inquiry"
  },
  recommendations: {
    "fba-profit": [
      {
        tag: "Profit Tracking",
        name: "Automate Real-Time FBA Profit & PPC Tracking",
        desc: "Manual calculators are great for product vetting. Once live, track real daily net profit, refunds, storage fees, and PPC automatically.",
        cta: "Explore Sellerboard",
        url: "https://sellerboard.com/",
        sponsored: false
      },
      {
        tag: "Product Research",
        name: "Verify Live Category Demand & FBA Fees",
        desc: "Validate real monthly sales volume, keyword CPC estimates, and Amazon size-tier fees before ordering inventory.",
        cta: "Explore Helium 10",
        url: "https://www.helium10.com/",
        sponsored: false
      },
      {
        tag: "Supplier Payments",
        name: "Save on FX Fees When Paying Overseas Factories",
        desc: "Cut wire transfer markups on USD/CNY supplier invoices and protect 1%–2% of your landed cost margin.",
        cta: "Explore Wise Business",
        url: "https://wise.com/business/",
        sponsored: false
      }
    ],
    "break-even-acos": [
      {
        tag: "PPC Analytics",
        name: "Monitor Live ACOS, TACOS & SKU Profit Automatically",
        desc: "Connect Seller Central to spot bleeding keywords and track real break-even profitability per ASIN every day.",
        cta: "Explore Sellerboard",
        url: "https://sellerboard.com/",
        sponsored: false
      },
      {
        tag: "Keyword & Bid Intel",
        name: "Research High-Converting Keywords & Estimated CPC",
        desc: "Estimate keyword search volume and realistic CPC bids before launching Amazon Sponsored Products campaigns.",
        cta: "Explore Helium 10",
        url: "https://www.helium10.com/",
        sponsored: false
      }
    ],
    "logistics": [
      {
        tag: "Freight Quotes",
        name: "Compare Instant Air & Ocean Freight Rates",
        desc: "Enter your carton CBM and chargeable weight to benchmark live door-to-door air, LCL, and FCL quotes online.",
        cta: "Compare on Freightos",
        url: "https://www.freightos.com/",
        sponsored: false
      },
      {
        tag: "Cross-Border FX",
        name: "Pay Freight Forwarders & Factories with Low FX Fees",
        desc: "Avoid hidden 3% bank exchange spreads when wiring deposits for container shipments and manufacturing orders.",
        cta: "Explore Wise Business",
        url: "https://wise.com/business/",
        sponsored: false
      }
    ]
  }
};

(function renderBoxFitMonetize() {
  const cfg = window.BOXFIT_MONETIZE;
  if (!cfg) return;

  // 1. Optional Sponsor Bar
  const sponsorHost = document.getElementById("sponsorMount");
  if (sponsorHost && cfg.sponsor && cfg.sponsor.enabled) {
    sponsorHost.innerHTML =
      '<div class="sponsor-bar">' +
        '<div class="sponsor-left">' +
          '<span class="sponsor-badge">' + cfg.sponsor.badge + '</span>' +
          '<div><strong>' + cfg.sponsor.title + '</strong><span>' + cfg.sponsor.text + '</span></div>' +
        '</div>' +
        '<a class="sponsor-cta" href="' + cfg.sponsor.url + '" target="_blank" rel="sponsored noopener noreferrer">' + cfg.sponsor.cta + ' &rarr;</a>' +
      '</div>';
  }

  // 2. Contextual Recommended Tools Section
  const recHost = document.getElementById("partnerStack");
  if (recHost) {
    const key = recHost.getAttribute("data-context") || "fba-profit";
    const items = cfg.recommendations[key] || [];
    if (items.length > 0) {
      const cards = items.map(function (item) {
        const rel = item.sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer";
        return (
          '<a class="partner-card" href="' + item.url + '" target="_blank" rel="' + rel + '">' +
            '<span class="partner-tag">' + item.tag + '</span>' +
            '<div class="partner-name">' + item.name + '</div>' +
            '<p class="partner-desc">' + item.desc + '</p>' +
            '<span class="partner-cta">' + item.cta + ' &rarr;</span>' +
          '</a>'
        );
      }).join("");
      recHost.innerHTML =
        '<div class="partner-header">' +
          '<h2>Recommended Tools to Scale This Workflow</h2>' +
          '<span class="disclosure-note">Independent picks &middot; Some links may become affiliate links (<a href="/privacy#disclosure">disclosure</a>)</span>' +
        '</div>' +
        '<div class="partner-grid">' + cards + '</div>';
    }
  }
})();
