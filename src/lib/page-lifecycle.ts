/*
 * Page lifecycle with client-side navigation (Astro's ClientRouter).
 *
 * A component's script runs once per visit, but the page under it changes on every
 * navigation. `onPageView(setup)` runs `setup` for the page on screen now and again for
 * each page swapped in later. Whatever `setup` returns (directly or from a promise) undoes
 * it — observers, GSAP animations, ScrollTriggers — and runs just before the page is
 * swapped out. Listeners added with the `signal` given to `setup` are removed then too.
 *
 *   onPageView((signal) => {
 *     window.addEventListener('scroll', onScroll, { signal });
 *     const observer = new IntersectionObserver(…);
 *     return () => observer.disconnect();
 *   });
 */

type Cleanup = () => void;
type Setup = (signal: AbortSignal) => void | Cleanup | Promise<void | Cleanup>;

function run(setup: Setup): Cleanup {
  const controller = new AbortController();
  const result = setup(controller.signal);
  return () => {
    controller.abort();
    // An async setup may still be loading (e.g. GSAP): its cleanup runs once it is ready.
    void Promise.resolve(result).then((cleanup) => cleanup?.());
  };
}

export function onPageView(setup: Setup): void {
  // The script runs after its page is in the document (first load or a swap): set up now.
  let cleanup = run(setup);
  let stale = false;

  document.addEventListener('astro:before-swap', () => {
    cleanup();
    stale = true;
  });

  // `astro:page-load` also fires for the first page, which is already set up.
  document.addEventListener('astro:page-load', () => {
    if (!stale) return;
    stale = false;
    cleanup = run(setup);
  });
}
