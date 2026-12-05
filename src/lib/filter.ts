/*
 * Category filter behavior, for the markup rendered by Filter.astro: toggle buttons with
 * `data-filter` (a category, or 'all') and `aria-pressed`, and a live region.
 *
 * The filtered list's items carry `data-category`. Choosing a filter hides the others, and
 * the result is announced to screen readers. With motion allowed, GSAP Flip (loaded only
 * then) slides the items to their new places; with prefers-reduced-motion the change is
 * instant. The group ships hidden and is shown here, so without JavaScript every item is
 * simply listed.
 */

interface FilterOptions {
  /** The group of filter buttons (Filter.astro). */
  group: HTMLElement;
  /** The live region that announces each result (Filter.astro). */
  status: HTMLElement;
  /** The filtered list: its height is animated while the items move. */
  list: HTMLElement;
  /** The items, each with data-category. */
  items: HTMLElement[];
  /** The announcement for a result: how many items are shown, and the label of the chosen
   *  category (null for all of them). */
  describe: (count: number, label: string | null) => string;
  signal: AbortSignal;
}

/** Returns a cleanup that stops a change still moving. */
export function setupFilter({
  group,
  status,
  list,
  items,
  describe,
  signal,
}: FilterOptions): () => void {
  const buttons = [...group.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  group.hidden = false;

  // GSAP Flip animates the items from their old to their new places (only with motion).
  const flip = motionAllowed
    ? Promise.all([import('gsap'), import('gsap/Flip')]).then(([{ gsap }, { Flip }]) => {
        gsap.registerPlugin(Flip);
        return { gsap, Flip };
      })
    : null;

  const show = (value: string): void => {
    for (const item of items) {
      item.hidden = value !== 'all' && item.dataset.category !== value;
    }
  };

  for (const button of buttons) {
    button.addEventListener(
      'click',
      async () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        const value = button.dataset.filter ?? 'all';
        buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));

        const gsapFlip = flip && (await flip.catch(() => null));
        if (gsapFlip) {
          const { gsap, Flip } = gsapFlip;
          // Start from wherever a running change left things, then finish it off.
          const state = Flip.getState(items);
          Flip.killFlipsOf(items);
          gsap.killTweensOf(list);
          const from = list.offsetHeight;
          list.style.height = '';
          show(value);
          const to = list.offsetHeight;
          /*
           * The items are positioned absolutely while they move, which would collapse the
           * list and pull the next section up behind them: its height is animated instead.
           */
          gsap.fromTo(
            list,
            { height: from },
            { height: to, duration: 0.5, ease: 'power2.inOut', clearProps: 'height' },
          );
          Flip.from(state, {
            duration: 0.5,
            ease: 'power2.inOut',
            absolute: true,
            onEnter: (entering) =>
              gsap.fromTo(
                entering,
                { opacity: 0, scale: 0.94 },
                { opacity: 1, scale: 1, duration: 0.4 },
              ),
            onLeave: (leaving) => gsap.to(leaving, { opacity: 0, scale: 0.94, duration: 0.3 }),
          });
        } else {
          show(value);
        }
        const count = items.filter((item) => !item.hidden).length;
        status.textContent = describe(
          count,
          value === 'all' ? null : (button.textContent?.trim() ?? null),
        );
      },
      { signal },
    );
  }

  return () => {
    void flip?.then(({ gsap, Flip }) => {
      Flip.killFlipsOf(items);
      gsap.killTweensOf(list);
    });
  };
}
