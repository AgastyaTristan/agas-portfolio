/**
 * Runs in <head> before the first paint. It only marks the page as waiting for the intro,
 * and hero.css hides the hero while that mark is there. Without the mark the finished page shows.
 * If the intro never starts, for example because the app script failed, the mark is removed.
 */
export const introScript = `(function () {
  try {
    if (sessionStorage.getItem("intro")) return;
    if (location.hash && location.hash !== "#home") return;
    if (new URLSearchParams(location.search).has("open")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("intro", "seen");
    var root = document.documentElement;
    root.dataset.intro = "wait";
    setTimeout(function () {
      if (root.dataset.intro === "wait") delete root.dataset.intro;
    }, 4000);
  } catch (error) {}
})()`;
