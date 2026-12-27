/** The pop-up that is open lives in the address: /?open=<slug>. */
const param = "open";

let trigger: HTMLElement | null = null;

const openedHere = () => window.history.state?.detail === true;

export function openDetail(slug: string, from: HTMLElement) {
  trigger = from;
  window.history.pushState({ detail: true }, "", `/?${param}=${slug}`);
}

/** Previous and next stay in one history entry, so Back always closes the pop-up. */
export function replaceDetail(slug: string) {
  window.history.replaceState({ detail: openedHere() }, "", `/?${param}=${slug}`);
}

/** Runs after the dialog closed. Back already cleaned the address; Esc and the buttons did not. */
export function leaveDetail() {
  if (!new URLSearchParams(window.location.search).has(param)) return focusTrigger();
  if (!openedHere()) {
    window.history.replaceState(null, "", "/");
    return focusTrigger();
  }
  // Going back to an address with a hash clears the focus, so wait until that is done.
  window.addEventListener("popstate", () => setTimeout(focusTrigger), { once: true });
  window.history.back();
}

/** Safari does not focus a link on click, so the dialog cannot give focus back by itself. */
function focusTrigger() {
  trigger?.focus({ preventScroll: true });
  trigger = null;
}

export const detailSlug = (search: Pick<URLSearchParams, "get">) => search.get(param);
