/**
 * OriginMakers — client-side routing, search, booking, geo stub
 */
(function () {
  "use strict";

  const WORKERS = [
    {
      id: "w1",
      name: "James Okonkwo",
      skill: "Plumber",
      rating: 4.9,
      reviews: 127,
      priceHr: 48,
      verified: true,
      badge: "Top Pro",
      area: "Downtown",
      available: "Today",
      jobs: 340,
      bio: "Licensed master plumber. Leaks, installs, water heaters.",
    },
    {
      id: "w2",
      name: "Priya Sharma",
      skill: "Electrician",
      rating: 4.95,
      reviews: 203,
      priceHr: 55,
      verified: true,
      badge: "Verified",
      area: "Westside",
      available: "Tomorrow",
      jobs: 512,
      bio: "Panel upgrades, EV chargers, safety inspections.",
    },
    {
      id: "w3",
      name: "Elena Vasquez",
      skill: "Cleaning",
      rating: 4.8,
      reviews: 89,
      priceHr: 35,
      verified: true,
      badge: "Rising Star",
      area: "Downtown",
      available: "Today",
      jobs: 156,
      bio: "Deep clean, move-out, eco products on request.",
    },
    {
      id: "w4",
      name: "Marcus Bell",
      skill: "Welder",
      rating: 4.7,
      reviews: 54,
      priceHr: 62,
      verified: true,
      badge: "Verified",
      area: "Industrial District",
      available: "This week",
      jobs: 98,
      bio: "Structural steel, gates, portable repair.",
    },
    {
      id: "w5",
      name: "Aisha Khan",
      skill: "Plumber",
      rating: 4.85,
      reviews: 91,
      priceHr: 44,
      verified: true,
      badge: "Top Pro",
      area: "Westside",
      available: "Today",
      jobs: 210,
      bio: "Drain cleaning, fixture installs, remodel support.",
    },
  ];

  const routes = {
    "": "view-home",
    "/": "view-home",
    "/about": "view-about",
    "/plumber-near-me": "view-plumber",
    "/electrician-near-me": "view-electrician",
    "/cleaning-near-me": "view-cleaning",
    "/register-worker": "view-register",
    "/search": "view-search",
    "/reviews": "view-reviews",
    "/contact": "view-contact",
  };

  const titles = {
    "view-home": "OriginMakers | Book trusted local pros — plumbers, electricians & more",
    "view-about": "About OriginMakers | Hyperlocal service marketplace",
    "view-plumber": "Plumber near me | Licensed plumbers | OriginMakers",
    "view-electrician": "Electrician near me | OriginMakers",
    "view-cleaning": "House cleaning near me | OriginMakers",
    "view-register": "Become an OriginMakers pro | Worker registration",
    "view-search": "Find pros near you | OriginMakers",
    "view-reviews": "Reviews & ratings | OriginMakers",
    "view-contact": "Contact OriginMakers",
  };

  function getHashRoute() {
    const h = (window.location.hash || "#/").replace(/^#/, "") || "/";
    const path = h.split("?")[0];
    return path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
  }

  function showView(id, options) {
    const skipScrollTop = options && options.skipScrollTop;
    document.querySelectorAll(".page-view").forEach((el) => {
      el.hidden = el.id !== id;
    });
    document.title = titles[id] || titles["view-home"];
    if (!skipScrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    document.dispatchEvent(new CustomEvent("originmakers:route", { detail: { id } }));
  }

  function navigate() {
    const path = getHashRoute();
    const viewId = routes[path] || routes[path + "/"] || "view-home";
    const landingAnchor = path === "about" || path === "work-with-us";
    showView(viewId, { skipScrollTop: landingAnchor });
    syncNavActive(path);
    if (landingAnchor) {
      requestAnimationFrame(() => {
        const el = document.getElementById(path);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function syncNavActive(path) {
    const norm = path === "" ? "/" : path;
    document.querySelectorAll("[data-nav-link]").forEach((a) => {
      const target = a.getAttribute("href") || "";
      const p = target.replace("#", "") || "/";
      const active = p === norm || (norm === "/" && (p === "/" || p === ""));
      if (active) {
        a.setAttribute("aria-current", "page");
        a.classList.add("text-emerald-700", "font-semibold");
      } else {
        a.removeAttribute("aria-current");
        a.classList.remove("text-emerald-700", "font-semibold");
      }
    });
  }

  function initRouter() {
    window.addEventListener("hashchange", navigate);
    if (!window.location.hash) window.location.hash = "#/";
    navigate();
  }

  function renderWorkerCards(container, list) {
    if (!container) return;
    container.innerHTML = list
      .map(
        (w) => `
      <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md" data-worker-id="${w.id}">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-lg font-bold text-slate-900">${escapeHtml(w.name)}</h3>
              ${w.verified ? '<span class="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800"><span class="material-symbols-outlined text-[14px]">verified</span> Verified</span>' : ""}
              ${w.badge ? `<span class="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900">${escapeHtml(w.badge)}</span>` : ""}
            </div>
            <p class="mt-1 text-sm text-slate-600">${escapeHtml(w.skill)} · ${escapeHtml(w.area)}</p>
          </div>
          <div class="text-right">
            <p class="text-lg font-bold text-slate-900">$${w.priceHr}<span class="text-sm font-normal text-slate-500">/hr</span></p>
            <p class="text-xs text-slate-500">${escapeHtml(w.available)}</p>
          </div>
        </div>
        <div class="mt-3 flex items-center gap-2 text-sm text-slate-700">
          <span class="text-amber-500" aria-hidden="true">★</span>
          <span class="font-semibold">${w.rating}</span>
          <span class="text-slate-400">(${w.reviews} reviews)</span>
        </div>
        <p class="mt-2 line-clamp-2 text-sm text-slate-600">${escapeHtml(w.bio)}</p>
        <div class="mt-4 flex flex-wrap gap-2">
          <button type="button" class="sn-book-worker rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800" data-id="${w.id}">Book</button>
          <button type="button" class="sn-profile rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50" data-id="${w.id}">View profile</button>
        </div>
      </article>`
      )
      .join("");
    container.querySelectorAll(".sn-book-worker").forEach((btn) => {
      btn.addEventListener("click", () => openBooking(btn.getAttribute("data-id")));
    });
    container.querySelectorAll(".sn-profile").forEach((btn) => {
      btn.addEventListener("click", () => openProfile(btn.getAttribute("data-id")));
    });
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function filterWorkers() {
    const skill = (document.getElementById("filter-skill")?.value || "").toLowerCase();
    const area = (document.getElementById("filter-area")?.value || "").toLowerCase();
    const minRating = parseFloat(document.getElementById("filter-rating")?.value || "0");
    const maxPrice = parseFloat(document.getElementById("filter-price")?.value || "999");
    return WORKERS.filter((w) => {
      const sk = !skill || w.skill.toLowerCase() === skill;
      const ar = !area || w.area.toLowerCase().includes(area);
      const rt = w.rating >= minRating;
      const pr = w.priceHr <= maxPrice;
      return sk && ar && rt && pr;
    });
  }

  function initSearch() {
    const grid = document.getElementById("search-results");
    const form = document.getElementById("search-filters");
    const apply = () => renderWorkerCards(grid, filterWorkers());
    form?.addEventListener("change", apply);
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      apply();
    });
    document.getElementById("btn-near-me")?.addEventListener("click", () => {
      const inp = document.getElementById("hero-location");
      if (!inp) return;
      if (!navigator.geolocation) {
        inp.placeholder = "Enter your area or PIN code";
        inp.focus();
        return;
      }
      inp.value = "Locating…";
      navigator.geolocation.getCurrentPosition(
        () => {
          inp.value = "Near you (demo: Downtown)";
          const fa = document.getElementById("filter-area");
          if (fa) fa.value = "downtown";
          window.location.hash = "#/search";
          setTimeout(apply, 50);
        },
        () => {
          inp.value = "";
          inp.placeholder = "Location unavailable — type your area";
          inp.focus();
        },
        { timeout: 8000 }
      );
    });
    apply();
  }

  /* Booking modal */
  let bookingStep = 1;
  let selectedWorkerId = null;

  function openBooking(workerId) {
    selectedWorkerId = workerId || null;
    bookingStep = 1;
    const m = document.getElementById("modal-booking");
    if (!m) return;
    m.hidden = false;
    document.body.classList.add("overflow-hidden");
    renderBookingStep();
  }

  function closeBooking() {
    const m = document.getElementById("modal-booking");
    if (m) m.hidden = true;
    document.body.classList.remove("overflow-hidden");
    bookingStep = 1;
  }

  function renderBookingStep() {
    const stepEl = document.getElementById("booking-step-indicator");
    const body = document.getElementById("booking-body");
    if (!body) return;
    if (stepEl) stepEl.textContent = `Step ${bookingStep} of 3`;

    if (bookingStep === 1) {
      body.innerHTML = `
        <h3 class="text-lg font-bold text-slate-900">What do you need?</h3>
        <p class="mt-1 text-sm text-slate-600">Choose a category and where you need help.</p>
        <div class="mt-4 space-y-3">
          <label class="block text-xs font-semibold uppercase tracking-wide text-slate-500">Service</label>
          <select id="bk-category" class="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-slate-900">
            <option>Plumber</option>
            <option>Electrician</option>
            <option>Cleaning</option>
            <option>Welder</option>
          </select>
          <label class="block text-xs font-semibold uppercase tracking-wide text-slate-500">Address or area</label>
          <input id="bk-address" type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2.5" placeholder="Street, neighborhood, or landmark" />
        </div>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 sn-bk-close">Cancel</button>
          <button type="button" id="bk-next-1" class="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Continue</button>
        </div>`;
    } else if (bookingStep === 2) {
      const w = WORKERS.find((x) => x.id === selectedWorkerId) || WORKERS[0];
      body.innerHTML = `
        <h3 class="text-lg font-bold text-slate-900">Pick your pro</h3>
        <p class="mt-1 text-sm text-slate-600">Top match for your area (demo).</p>
        <div class="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="font-bold text-slate-900">${escapeHtml(w.name)}</p>
              <p class="text-sm text-slate-600">${escapeHtml(w.skill)} · ★ ${w.rating} (${w.reviews})</p>
            </div>
            <p class="text-lg font-bold">$${w.priceHr}/hr</p>
          </div>
          <p class="mt-2 text-sm text-slate-600">${escapeHtml(w.bio)}</p>
        </div>
        <div class="mt-6 flex justify-between gap-2">
          <button type="button" id="bk-back-2" class="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Back</button>
          <button type="button" id="bk-next-2" class="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Continue</button>
        </div>`;
      if (!selectedWorkerId) selectedWorkerId = w.id;
    } else {
      body.innerHTML = `
        <h3 class="text-lg font-bold text-slate-900">Confirm</h3>
        <p class="mt-1 text-sm text-slate-600">We’ll send a confirmation SMS (demo — no message sent).</p>
        <div class="mt-4 space-y-3">
          <label class="block text-xs font-semibold uppercase tracking-wide text-slate-500">Preferred date</label>
          <input id="bk-date" type="date" class="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
          <label class="block text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</label>
          <input id="bk-phone" type="tel" class="w-full rounded-xl border border-slate-200 px-3 py-2.5" placeholder="+1 …" />
        </div>
        <div class="mt-6 flex justify-between gap-2">
          <button type="button" id="bk-back-3" class="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Back</button>
          <button type="button" id="bk-submit" class="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Confirm booking</button>
        </div>`;
    }

    body.querySelector(".sn-bk-close")?.addEventListener("click", closeBooking);
    body.querySelector("#bk-next-1")?.addEventListener("click", () => {
      bookingStep = 2;
      renderBookingStep();
    });
    body.querySelector("#bk-back-2")?.addEventListener("click", () => {
      bookingStep = 1;
      renderBookingStep();
    });
    body.querySelector("#bk-next-2")?.addEventListener("click", () => {
      bookingStep = 3;
      renderBookingStep();
    });
    body.querySelector("#bk-back-3")?.addEventListener("click", () => {
      bookingStep = 2;
      renderBookingStep();
    });
    body.querySelector("#bk-submit")?.addEventListener("click", () => {
      alert("Thanks! Your booking request was recorded (demo).");
      closeBooking();
    });
  }

  function openProfile(id) {
    const w = WORKERS.find((x) => x.id === id);
    if (!w) return;
    const m = document.getElementById("modal-profile");
    const content = document.getElementById("profile-content");
    if (!m || !content) return;
    content.innerHTML = `
      <div class="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div class="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-2xl font-bold text-emerald-800">${escapeHtml(w.name.charAt(0))}</div>
        <div class="min-w-0 flex-1">
          <h3 class="text-xl font-bold text-slate-900">${escapeHtml(w.name)}</h3>
          <p class="text-slate-600">${escapeHtml(w.skill)} · ${escapeHtml(w.area)}</p>
          <p class="mt-2 text-sm text-slate-600">${escapeHtml(w.bio)}</p>
          <dl class="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div><dt class="text-slate-500">Rating</dt><dd class="font-semibold text-slate-900">★ ${w.rating} (${w.reviews} reviews)</dd></div>
            <div><dt class="text-slate-500">Rate</dt><dd class="font-semibold text-slate-900">$${w.priceHr}/hr</dd></div>
            <div><dt class="text-slate-500">Jobs on OriginMakers</dt><dd class="font-semibold text-slate-900">${w.jobs}</dd></div>
            <div><dt class="text-slate-500">Availability</dt><dd class="font-semibold text-slate-900">${escapeHtml(w.available)}</dd></div>
          </dl>
          <button type="button" class="sn-book-worker mt-4 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800 sm:w-auto sm:px-6" data-id="${w.id}">Book ${escapeHtml(w.name.split(" ")[0])}</button>
        </div>
      </div>`;
    content.querySelector(".sn-book-worker")?.addEventListener("click", () => {
      m.hidden = true;
      openBooking(w.id);
    });
    m.hidden = false;
    document.body.classList.add("overflow-hidden");
  }

  function closeProfile() {
    const m = document.getElementById("modal-profile");
    if (m) m.hidden = true;
    document.body.classList.remove("overflow-hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initRouter();
    initSearch();

    document.querySelectorAll(".sn-open-booking").forEach((b) =>
      b.addEventListener("click", () => openBooking(null))
    );
    document.getElementById("modal-booking-close")?.addEventListener("click", closeBooking);
    document.getElementById("modal-profile-close")?.addEventListener("click", closeProfile);
    document.getElementById("modal-booking")?.addEventListener("click", (e) => {
      if (e.target.id === "modal-booking") closeBooking();
    });
    document.getElementById("modal-profile")?.addEventListener("click", (e) => {
      if (e.target.id === "modal-profile") closeProfile();
    });
  });
})();
