/* =========================================================
   Router — a small, dependency-free client-side router.
   Responsibilities:
     - Register routes with optional dynamic segments (:id)
     - Navigate via History API (pushState) without full reloads
     - Respond to browser back/forward (popstate)
     - Match the current URL to a registered route + extract params
     - Fall back to a notFound handler for unmatched paths
   ========================================================= */

class Router {
  constructor() {
    this.routes = []; // { pattern, regex, paramNames, handler }
    this.notFoundHandler = null;

    // Handle back/forward navigation.
    window.addEventListener("popstate", () => this.resolve());
  }

  /**
   * Register a route. Pattern segments starting with ':' are
   * captured as named parameters, e.g. "/trails/:id" matches
   * "/trails/cedar-ridge" and yields params.id === "cedar-ridge".
   */
  register(pattern, handler) {
    const paramNames = [];
    const regexStr = pattern
      .split("/")
      .map((segment) => {
        if (segment.startsWith(":")) {
          paramNames.push(segment.slice(1));
          return "([^/]+)";
        }
        return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // escape literals
      })
      .join("/");

    this.routes.push({
      pattern,
      regex: new RegExp(`^${regexStr}/?$`),
      paramNames,
      handler,
    });
    return this;
  }

  notFound(handler) {
    this.notFoundHandler = handler;
    return this;
  }

  /** Navigate to a new internal path, pushing it onto browser history. */
  navigate(path) {
    if (path === window.location.pathname) {
      this.resolve();
      return;
    }
    window.history.pushState({}, "", path);
    this.resolve();
  }

  /** Match the current URL against registered routes and invoke the handler. */
  resolve() {
    const path = window.location.pathname;

    for (const route of this.routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = decodeURIComponent(match[i + 1]);
        });
        route.handler(params);
        return;
      }
    }

    if (this.notFoundHandler) {
      this.notFoundHandler(path);
    }
  }

  /** Wire up any element with data-link to navigate via the router instead of reloading. */
  interceptLinks(root = document) {
    root.addEventListener("click", (event) => {
      const link = event.target.closest("[data-link]");
      if (!link) return;

      event.preventDefault();
      const href = link.getAttribute("href");
      this.navigate(href);
    });
  }
}
