/* =========================================================
   State — a single in-memory store for data the views need.
   Kept intentionally simple (a plain object + a getter),
   since a full state-management library would be overkill
   for a small-scale SPA simulation.
   ========================================================= */

const state = {
  trails: [
    {
      id: "millpond-loop",
      name: "Millpond Loop",
      difficulty: "Easy",
      distance: "4.2 km",
      gain: "+45m",
      summary: "Flat, shaded, good for a first hike with kids.",
      detail: "A gentle loop around Millpond, mostly under tree cover. Wide, well-marked path suitable for a jogging stroller. Benches at the halfway point make it easy to turn a short walk into a picnic stop.",
    },
    {
      id: "cedar-ridge-trail",
      name: "Cedar Ridge Trail",
      difficulty: "Moderate",
      distance: "9.6 km",
      gain: "+380m",
      summary: "Steady climb through cedar forest to a lookout point.",
      detail: "A sustained climb through mixed cedar and pine, gaining most of its elevation in the first 4km. The lookout point at the summit looks back over the Millpond valley and is a popular spot for a trail lunch before the descent.",
    },
    {
      id: "iron-peak-traverse",
      name: "Iron Peak Traverse",
      difficulty: "Hard",
      distance: "16.8 km",
      gain: "+920m",
      summary: "Exposed scrambling near the summit, start before dawn.",
      detail: "Newtown's toughest day hike. The final kilometre involves exposed scrambling with hands-on rock contact in places, and the ridge is not recommended in wet or windy conditions. Most hikers start before dawn to summit by mid-morning and beat the afternoon heat on the exposed traverse.",
    },
  ],

  gear: [
    { id: "38l-daypack", name: "38L Daypack", price: "$89", label: "PACKS", icon: "icon-backpack.svg", desc: "Rolltop closure, hip belt, and a rain cover tucked in the base pocket." },
    { id: "2-person-tent", name: "2-Person Tent", price: "$210", label: "SHELTER", icon: "icon-tent.svg", desc: "Freestanding, 3-season, pitches in under four minutes solo." },
    { id: "baseplate-compass", name: "Baseplate Compass", price: "$24", label: "NAVIGATION", icon: "icon-compass.svg", desc: "A back-up when your phone battery isn't. Declination-adjustable." },
    { id: "ridge-hiking-boot", name: "Ridge Hiking Boot", price: "$145", label: "FOOTWEAR", icon: "icon-boots.svg", desc: "Waterproof membrane, broken in out of the box, not after mile six." },
  ],

  getTrailById(id) {
    return this.trails.find((t) => t.id === id) || null;
  },
};

/* =========================================================
   Views — each function returns an HTML string for a route.
   Keeping views as pure string-returning functions (rather
   than direct DOM writes) keeps them easy to test and keeps
   all actual DOM mutation in one place (app.js's render()).
   ========================================================= */

const views = {
  home() {
    return `
      <section class="view-hero">
        <p class="eyebrow">Independent trail outfitter · Newtown</p>
        <h1>Plan your next trail, right here.</h1>
        <p class="view-lede">A small single-page demo: browse gear and trails without a single full page reload. Every link below updates the URL and the view instantly.</p>
        <div class="hero-actions">
          <a href="/gear" data-link class="btn btn-primary">Browse gear</a>
          <a href="/trails" data-link class="btn btn-ghost">See trails</a>
        </div>
      </section>
    `;
  },

  gear() {
    const cards = state.gear.map((item) => `
      <article class="card">
        <img src="assets/images/${item.icon}" alt="Illustration of ${item.name}" width="72" height="72">
        <p class="card-label">${item.label}</p>
        <h3>${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <p class="card-price">${item.price}</p>
      </article>
    `).join("");

    return `
      <section class="view-section">
        <h1>Trail-tested gear</h1>
        <p class="view-lede">Four essentials, picked because we'd take them ourselves.</p>
        <div class="card-grid">${cards}</div>
      </section>
    `;
  },

  trailsList() {
    const rows = state.trails.map((t) => `
      <a href="/trails/${t.id}" data-link class="trail-row">
        <span class="trail-diff diff-${t.difficulty.toLowerCase()}">${t.difficulty}</span>
        <span class="trail-info">
          <strong>${t.name}</strong>
          <span>${t.distance} · ${t.summary}</span>
        </span>
        <span class="trail-stat">${t.gain}</span>
      </a>
    `).join("");

    return `
      <section class="view-section">
        <h1>Trails near Newtown</h1>
        <p class="view-lede">Tap a trail for the full write-up.</p>
        <div class="trail-list">${rows}</div>
      </section>
    `;
  },

  trailLoading() {
    return `
      <section class="view-section">
        <p class="view-back"><a href="/trails" data-link>&larr; Back to trails</a></p>
        <div class="skeleton" aria-live="polite" aria-busy="true">Loading trail\u2026</div>
      </section>
    `;
  },

  trailDetail(trail) {
    if (!trail) {
      return views.notFound("/trails/…");
    }
    return `
      <section class="view-section">
        <p class="view-back"><a href="/trails" data-link>&larr; Back to trails</a></p>
        <span class="trail-diff diff-${trail.difficulty.toLowerCase()}">${trail.difficulty}</span>
        <h1>${trail.name}</h1>
        <p class="trail-meta">${trail.distance} · ${trail.gain} elevation gain</p>
        <p class="view-lede">${trail.detail}</p>
      </section>
    `;
  },

  about() {
    return `
      <section class="view-section">
        <h1>About Trailhead</h1>
        <p class="view-lede">Independent trail outfitter based in Newtown. Open Tue–Sat, 10:00–17:00 at 14 Kiln Yard.</p>
        <p class="view-lede">This page is a small single-page-application simulation built to demonstrate client-side routing, dynamic content loading, and state management with plain JavaScript.</p>
      </section>
    `;
  },

  notFound(path) {
    return `
      <section class="view-section view-notfound">
        <h1>404 — Page not found</h1>
        <p class="view-lede">There's no view for <code>${path}</code>. It may have been moved, or the link was mistyped.</p>
        <a href="/" data-link class="btn btn-primary">Back to home</a>
      </section>
    `;
  },
};
