/* =========================================================
   App — wires the router to the DOM: registers every route,
   renders the matching view into #app with a fade/slide
   transition, and keeps the nav's "active" link in sync.
   ========================================================= */

(function () {
  const router = new Router();
  const outlet = document.getElementById("app");
  const navLinks = document.querySelectorAll("[data-nav-link]");

  /**
   * Swap the outlet's content with a short transition rather
   * than an abrupt replace, so route changes feel like part
   * of one continuous app instead of a page swap.
   */
  function render(html, routePath) {
    outlet.classList.add("view-leaving");

    window.setTimeout(() => {
      outlet.innerHTML = html;
      outlet.classList.remove("view-leaving");
      outlet.classList.add("view-entering");

      // Force a reflow so the "entering" transition actually plays
      // instead of being coalesced with the class removal above.
      void outlet.offsetWidth;
      outlet.classList.remove("view-entering");

      updateActiveNav(routePath);
      outlet.focus();
    }, 120);
  }

  function updateActiveNav(routePath) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === routePath
        || (routePath.startsWith("/trails") && link.getAttribute("href") === "/trails");
      link.classList.toggle("is-active-link", isActive);
    });
  }

  /* ---------------------------------------------------------
     Route registration
     --------------------------------------------------------- */
  router
    .register("/", () => render(views.home(), "/"))
    .register("/gear", () => render(views.gear(), "/gear"))
    .register("/trails", () => render(views.trailsList(), "/trails"))
    .register("/about", () => render(views.about(), "/about"))
    .register("/trails/:id", (params) => {
      // Simulate an async content fetch (as a real SPA would hit an API)
      // by briefly showing a loading state before the data "arrives".
      render(views.trailLoading(), "/trails");
      window.setTimeout(() => {
        const trail = state.getTrailById(params.id);
        outlet.innerHTML = views.trailDetail(trail);
        updateActiveNav("/trails");
      }, 350);
    })
    .notFound((path) => render(views.notFound(path), path));

  router.interceptLinks(document);

  // Resolve whatever URL the app was loaded with (deep link or root).
  router.resolve();
})();
