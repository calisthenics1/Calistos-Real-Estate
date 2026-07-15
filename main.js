// ============================================================
// CALISTOS ESTATES — property ledger data + site behaviour
// ============================================================

const UNSPLASH = (id, w = 800, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`;

const PROPERTIES = [
  { code: "CE-C25-01", title: "The Ridge View",      type: "3-Bedroom Semi-Detached", beds: 3, baths: 3, size: 145, price: 980000,  community: "Community 25", status: "ready", img: "1628624747186-a941c476b7ef" },
  { code: "CE-C26-02", title: "The Palmwood",         type: "4-Bedroom Detached",      beds: 4, baths: 4, size: 210, price: 1650000, community: "Community 26", status: "ready", img: "1605276374104-dee2a0ed3cd6" },
  { code: "CE-C25-03", title: "Sunview Bungalow",     type: "2-Bedroom Bungalow",      beds: 2, baths: 2, size: 95,  price: 620000,  community: "Community 25", status: "fast",  img: "1570129477492-45c003edd2be" },
  { code: "CE-C26-04", title: "The Baobab House",     type: "3-Bedroom Detached",      beds: 3, baths: 3, size: 160, price: 1120000, community: "Community 26", status: "build", img: "1580587771525-78b9dba3b914" },
  { code: "CE-C25-05", title: "Coral Court",          type: "4-Bedroom Townhouse",     beds: 4, baths: 4, size: 195, price: 1480000, community: "Community 25", status: "ready", img: "1647579350413-a6ada4e480ed" },
  { code: "CE-C26-06", title: "Dusk Villa",           type: "3-Bedroom Semi-Detached", beds: 3, baths: 2, size: 140, price: 940000,  community: "Community 26", status: "fast",  img: "1606402179428-a57976d71fa4" },
  { code: "CE-C25-07", title: "Harmattan House",      type: "3-Bedroom Detached",      beds: 3, baths: 3, size: 150, price: 1050000, community: "Community 25", status: "ready", img: "1598228723793-52759bba239c" },
  { code: "CE-C26-08", title: "Willow Court",         type: "2-Bedroom Bungalow",      beds: 2, baths: 2, size: 100, price: 650000,  community: "Community 26", status: "ready", img: "1523217582562-09d0def993a6" },
  { code: "CE-C25-09", title: "The Grove Duplex",     type: "4-Bedroom Duplex",        beds: 4, baths: 5, size: 230, price: 1890000, community: "Community 25", status: "build", img: "1568605114967-8130f3a36994" },
  { code: "CE-C26-10", title: "Amber Court",          type: "3-Bedroom Semi-Detached", beds: 3, baths: 3, size: 148, price: 1010000, community: "Community 26", status: "ready", img: "1592595896616-c37162298647" },
  { code: "CE-C25-11", title: "Whitestone House",     type: "3-Bedroom Detached",      beds: 3, baths: 3, size: 165, price: 1150000, community: "Community 25", status: "fast",  img: "1628744448840-55bdb2497bd4" },
  { code: "CE-C26-12", title: "The Terrace",          type: "4-Bedroom Townhouse",     beds: 4, baths: 4, size: 200, price: 1520000, community: "Community 26", status: "ready", img: "1613977257592-4871e5fcd7c4" },
  { code: "CE-C25-13", title: "Cedar Bungalow",       type: "2-Bedroom Bungalow",      beds: 2, baths: 2, size: 92,  price: 600000,  community: "Community 25", status: "ready", img: "1503594384566-461fe158e797" },
  { code: "CE-C26-14", title: "Golden Acre House",    type: "4-Bedroom Detached",      beds: 4, baths: 4, size: 215, price: 1700000, community: "Community 26", status: "build", img: "1680645944941-da9198d7f6aa" },
  { code: "CE-C25-15", title: "Riverside Court",      type: "3-Bedroom Semi-Detached", beds: 3, baths: 3, size: 142, price: 970000,  community: "Community 25", status: "ready", img: "1613490493576-7fde63acd811" },
  { code: "CE-C26-16", title: "The Blue Gate",        type: "3-Bedroom Detached",      beds: 3, baths: 3, size: 155, price: 1080000, community: "Community 26", status: "fast",  img: "1627141234469-24711efb373c" },
  { code: "CE-C25-17", title: "Twin Palms House",     type: "4-Bedroom Duplex",        beds: 4, baths: 5, size: 225, price: 1850000, community: "Community 25", status: "ready", img: "1513584684374-8bab748fbf90" },
  { code: "CE-C26-18", title: "Evenstar Villa",       type: "4-Bedroom Detached",      beds: 4, baths: 4, size: 205, price: 1600000, community: "Community 26", status: "ready", img: "1531971589569-0d9370cbe1e5" },
  { code: "CE-C25-19", title: "Poolside Manor",       type: "4-Bedroom Detached",      beds: 4, baths: 5, size: 240, price: 2100000, community: "Community 25", status: "ready", img: "1512917774080-9991f1c4c750" },
  { code: "CE-C26-20", title: "Lakeview House",       type: "3-Bedroom Detached",      beds: 3, baths: 3, size: 158, price: 1090000, community: "Community 26", status: "build", img: "1599777560450-e462cffc5368" },
  { code: "CE-C25-21", title: "Blue Lagoon Villa",    type: "4-Bedroom Detached",      beds: 4, baths: 4, size: 212, price: 1680000, community: "Community 25", status: "fast",  img: "1602343168117-bb8ffe3e2e9f" },
  { code: "CE-C26-22", title: "Ivory Court",          type: "3-Bedroom Semi-Detached", beds: 3, baths: 3, size: 146, price: 1000000, community: "Community 26", status: "ready", img: "1691425700585-c108acad6467" },
  { code: "CE-C25-23", title: "Stonebridge House",    type: "3-Bedroom Detached",      beds: 3, baths: 3, size: 152, price: 1040000, community: "Community 25", status: "ready", img: "1515263487990-61b07816b324" },
  { code: "CE-C26-24", title: "The Summit",           type: "4-Bedroom Townhouse",     beds: 4, baths: 4, size: 198, price: 1550000, community: "Community 26", status: "build", img: "1628012209120-d9db7abf7eab" },
];

const STATUS_LABEL = { ready: "Move-in Ready", fast: "Selling Fast", build: "Under Construction" };
const STATUS_CLASS = { ready: "status-ready", fast: "status-fast", build: "status-build" };

function formatGHS(n) {
  return "GH₵ " + n.toLocaleString("en-GH");
}

function propertyCard(p) {
  return `
    <article class="ledger-card">
      <div class="ledger-photo">
        <img src="${UNSPLASH(p.img)}" alt="${p.title}, ${p.type} in ${p.community}" loading="lazy" />
        <span class="ledger-tag">${p.code}</span>
        <span class="ledger-status ${STATUS_CLASS[p.status]}">${STATUS_LABEL[p.status]}</span>
      </div>
      <div class="ledger-body">
        <h3>${p.title}</h3>
        <div class="ledger-loc">${p.type} · Tema ${p.community}, Ghana</div>
        <div class="ledger-specs">
          <span>${p.beds} bd</span>
          <span>${p.baths} ba</span>
          <span>${p.size} m²</span>
        </div>
        <div class="ledger-price-row">
          <span class="ledger-price">${formatGHS(p.price)}</span>
          <a class="ledger-link" href="contact.html?plot=${encodeURIComponent(p.code)}">Inquire →</a>
        </div>
      </div>
    </article>`;
}

function renderFeatured() {
  const el = document.getElementById("featured-grid");
  if (!el) return;
  const picks = [PROPERTIES[0], PROPERTIES[18], PROPERTIES[8], PROPERTIES[16], PROPERTIES[1], PROPERTIES[20]];
  el.innerHTML = picks.map(propertyCard).join("");
}

function renderListings(filter = { community: "all", beds: "all" }) {
  const el = document.getElementById("listings-grid");
  if (!el) return;
  const filtered = PROPERTIES.filter(p => {
    const cOk = filter.community === "all" || p.community === filter.community;
    const bOk = filter.beds === "all" || String(p.beds) === filter.beds;
    return cOk && bOk;
  });
  el.innerHTML = filtered.map(propertyCard).join("");
  const countEl = document.getElementById("results-count");
  if (countEl) countEl.textContent = `Showing ${filtered.length} of ${PROPERTIES.length} available homes`;
}

function initFilters() {
  const chips = document.querySelectorAll(".chip");
  if (!chips.length) return;
  const state = { community: "all", beds: "all" };
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const group = chip.dataset.group;
      document.querySelectorAll(`.chip[data-group="${group}"]`).forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state[group] = chip.dataset.value;
      renderListings(state);
    });
  });
}

function initNavToggle() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
  });
}

function prefillPlotFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const plot = params.get("plot");
  const field = document.getElementById("f-plot");
  if (plot && field) field.value = plot;
}

function initContactForm() {
  const form = document.getElementById("inquiry-form");
  if (!form) return;
  const msg = document.getElementById("form-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("f-name").value.trim();
    const phone = document.getElementById("f-phone").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const phoneOk = /^[0-9+\-\s()]{7,}$/.test(phone);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    msg.classList.remove("show", "ok", "err");
    if (!name || !phoneOk || !emailOk) {
      msg.textContent = "Please fill in your name, and a valid phone number and email address.";
      msg.classList.add("show", "err");
      return;
    }
    msg.textContent = "Thank you — your inquiry has been received. Our sales team will contact you within one business day.";
    msg.classList.add("show", "ok");
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  renderFeatured();
  renderListings();
  initFilters();
  prefillPlotFromQuery();
  initContactForm();
});
