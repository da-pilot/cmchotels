/**
 * Capital Note — split panel on Mezzanine band (Development page)
 *
 * Authoring shape:
 *   row 1, cell 1 = eyebrow text
 *   row 2, cell 1 = <h2> headline
 *   row 3, cell 1 = body paragraph(s)
 *   row 4, cell 1 = CTA anchor wrapped in <strong> or <em> (decorateButton applies .btn-*)
 *   row 5, cell 1 = <picture>/<img> for the right-side imagery (optional)
 *
 * Renders a 2-column split: copy + CTA on the left, image on the right.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const split = document.createElement('div');
  split.className = 'capital-note-split';

  const copy = document.createElement('div');
  copy.className = 'capital-note-copy';

  const media = document.createElement('div');
  media.className = 'capital-note-media';

  // Walk rows; route content (no <img>/<picture>) into copy and media into media side.
  rows.forEach((row, idx) => {
    const cell = row.children[0];
    if (!cell) return;
    const picture = cell.querySelector('picture, img');
    if (picture) {
      const wrap = document.createElement('div');
      wrap.className = 'capital-note-image';
      wrap.append(picture.closest('picture') || picture);
      media.append(wrap);
      return;
    }

    if (idx === 0) {
      // eyebrow
      const text = cell.textContent.trim();
      if (text) {
        const eyebrow = document.createElement('span');
        eyebrow.className = 'eyebrow';
        eyebrow.textContent = text;
        copy.append(eyebrow);
      }
      return;
    }

    const heading = cell.querySelector('h1, h2, h3, h4');
    if (heading) {
      const h = heading.cloneNode(true);
      h.classList.add('capital-note-headline');
      copy.append(h);
      return;
    }

    // CTA row: a paragraph that contains only an anchor (and possibly em/strong)
    const anchor = cell.querySelector('a');
    const isCtaOnly = anchor && cell.textContent.trim() === anchor.textContent.trim();
    if (isCtaOnly) {
      const ctaWrap = document.createElement('p');
      ctaWrap.className = 'capital-note-cta';
      // Move all children (preserves <strong>/<em> wrappers for decorateButton)
      [...cell.childNodes].forEach((n) => ctaWrap.append(n.cloneNode(true)));
      copy.append(ctaWrap);
      return;
    }

    // Otherwise treat as body paragraphs
    [...cell.children].forEach((c) => copy.append(c.cloneNode(true)));
    if (!cell.children.length) {
      const p = document.createElement('p');
      p.innerHTML = cell.innerHTML.trim();
      copy.append(p);
    }
  });

  split.append(copy);
  if (media.children.length) split.append(media);
  block.replaceChildren(split);
}
