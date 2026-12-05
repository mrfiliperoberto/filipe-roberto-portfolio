/*
 * Lightbox behavior, for the markup rendered by Lightbox.astro (a native <dialog>).
 *
 * Each opener is a link to the image's large file that carries its details:
 *   data-large-src, data-large-width, data-large-height — the large file shown
 *   data-alt                                             — its alternative text
 *   data-caption                                         — optional caption
 * A click on a link opens the dialog on that image. Arrow keys and buttons move between the
 * images (wrapping around), Esc, the close button or the backdrop close it, Tab stays inside
 * while it is open, and focus goes back to the link afterwards. Without JavaScript the links
 * simply open the large files.
 */

export function setupLightbox(
  dialog: HTMLDialogElement,
  links: HTMLAnchorElement[],
  signal: AbortSignal,
): void {
  if (links.length === 0) return;

  const image = dialog.querySelector<HTMLImageElement>('.lightbox-image')!;
  const counter = dialog.querySelector<HTMLElement>('.lightbox-counter')!;
  const caption = dialog.querySelector<HTMLElement>('.lightbox-caption')!;
  const status = dialog.querySelector<HTMLElement>('[data-lightbox-status]')!;
  dialog.toggleAttribute('data-single', links.length === 1); // nothing to move between

  let current = 0;
  let opener: HTMLElement | null = null;

  const show = (index: number): void => {
    current = (index + links.length) % links.length; // wraps around at both ends
    const link = links[current]!;
    image.src = link.dataset.largeSrc ?? link.href;
    image.width = Number(link.dataset.largeWidth);
    image.height = Number(link.dataset.largeHeight);
    image.alt = link.dataset.alt ?? '';
    caption.textContent = link.dataset.caption ?? '';
    caption.hidden = !link.dataset.caption;
    counter.textContent = `${current + 1} / ${links.length}`;
    status.textContent = `Imagem ${current + 1} de ${links.length}: ${image.alt}`;
  };

  links.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener(
      'click',
      (event) => {
        event.preventDefault();
        opener = link;
        show(i);
        dialog.showModal(); // modal: the rest of the page is inert while it is open
      },
      { signal },
    );
  });

  dialog.addEventListener(
    'click',
    (event) => {
      const target = event.target as HTMLElement;
      const action = target.closest<HTMLElement>('[data-action]')?.dataset.action;
      if (action === 'close' || target === dialog) dialog.close(); // the button, or the backdrop
      if (action === 'prev') show(current - 1);
      if (action === 'next') show(current + 1);
    },
    { signal },
  );

  /*
   * Focus trap: a modal dialog already makes the page inert, but Tab past its last button
   * would leave for the browser's own toolbar. Instead it cycles through the buttons.
   */
  const buttons = [...dialog.querySelectorAll<HTMLButtonElement>('button')];
  const focusable = (): HTMLButtonElement[] =>
    buttons.filter((button) => getComputedStyle(button).visibility !== 'hidden');

  dialog.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Tab') {
        const list = focusable();
        const first = list[0];
        const last = list[list.length - 1];
        if (event.shiftKey && document.activeElement === first) last?.focus();
        else if (!event.shiftKey && document.activeElement === last) first?.focus();
        else return;
        event.preventDefault();
        return;
      }
      if (event.key === 'ArrowLeft') show(current - 1);
      else if (event.key === 'ArrowRight') show(current + 1);
      else return;
      event.preventDefault();
    },
    { signal },
  );

  // Esc closes natively; either way, focus goes back to the link that opened it.
  dialog.addEventListener(
    'close',
    () => {
      opener?.focus();
      status.textContent = '';
    },
    { signal },
  );
}
