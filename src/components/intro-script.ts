/**
 * Runs in <head> before the first paint. It only marks the page as waiting for the intro,
 * and swarm.css hides the first screen while that mark is there. Without the mark the finished page shows.
 * It plays on every visit and every reload. A reload starts at the top again, wherever the page was.
 * Links to a section or a pop-up, and the back button, go straight to their place.
 * If the intro never starts, for example because the app script failed, the mark is removed.
 */
export const introScript = `(function () {
  try {
    if (new URLSearchParams(location.search).has("open")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var visit = performance.getEntriesByType("navigation")[0];
    if (visit && visit.type === "back_forward") return;
    if (visit && visit.type === "reload") {
      history.scrollRestoration = "manual";
      history.replaceState(history.state, "", location.pathname + location.search);
    } else if (location.hash && location.hash !== "#home") return;
    var root = document.documentElement;
    root.dataset.intro = "wait";
    setTimeout(function () {
      if (root.dataset.intro !== "wait") return;
      delete root.dataset.intro;
      history.scrollRestoration = "auto";
    }, 4000);
  } catch (error) {}
})()`;
