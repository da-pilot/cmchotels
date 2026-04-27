/**
 * Completed — recent construction work grid (Construction page)
 *
 * Authoring shape:
 *   row 1, cells = `eyebrow | <h2>headline</h2> | CTA <em><a></a></em>`
 *   rows 2..N    = property cards: cells `picture | meta-line | name | location/keys`
 *
 * Renders a header row with CTA on the right, then a 4-up property-card grid.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const header = document.createElement('div');
  header.className = 'completed-header';

  const headerRow = rows.shift();
  if (headerRow) {
    const cells = [...headerRow.children];

    const intro = document.createElement('div');
    intro.className = 'completed-intro';

    const eyebrowCell = cells[0];
    if (eyebrowCell && eyebrowCell.textContent.trim()) {
      const eyebrow = document.createElement('span');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = eyebrowCell.textContent.trim();
      intro.append(eyebrow);
    }

    const titleCell = cells[1];
    if (titleCell) {
      const heading = titleCell.querySelector('h1, h2, h3, h4');
      if (heading) {
        const h = heading.cloneNode(true);
        h.classList.add('completed-title');
        intro.append(h);
      }
    }
    header.append(intro);

    const ctaCell = cells[2];
    if (ctaCell) {
      const anchor = ctaCell.querySelector('a');
      if (anchor) {
        const ctaWrap = document.createElement('p');
        ctaWrap.className = 'completed-cta';
        [...ctaCell.childNodes].forEach((n) => ctaWrap.append(n.cloneNode(true)));
        header.append(ctaWrap);
      }
    }
  }

  const grid = document.createElement('div');
  grid.className = 'completed-grid';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const card = document.createElement('article');
    card.className = 'completed-card';

    const imgCell = cells[0];
    if (imgCell) {
      const image = document.createElement('div');
      image.className = 'completed-card-image';
      const picture = imgCell.querySelector('picture, img');
      if (picture) {
        image.append(picture.closest('picture') || picture);
      } else {
        image.classList.add('completed-card-placeholder');
        const label = document.createElement('div');
        label.className = 'completed-card-label';
        label.textContent = imgCell.textContent.trim();
        image.append(label);
      }
      card.append(image);
    }

    const body = document.createElement('div');
    body.className = 'completed-card-body';

    const metaCell = cells[1];
    if (metaCell && metaCell.textContent.trim()) {
      const meta = document.createElement('div');
      meta.className = 'completed-card-meta';
      meta.innerHTML = metaCell.innerHTML.trim();
      body.append(meta);
    }

    const nameCell = cells[2];
    if (nameCell) {
      const heading = nameCell.querySelector('h1, h2, h3, h4, h5, h6');
      const h3 = document.createElement('h3');
      h3.innerHTML = heading ? heading.innerHTML : nameCell.innerHTML.trim();
      body.append(h3);
    }

    const locCell = cells[3];
    if (locCell && locCell.textContent.trim()) {
      const loc = document.createElement('div');
      loc.className = 'completed-card-loc';
      loc.innerHTML = locCell.innerHTML.trim();
      body.append(loc);
    }

    card.append(body);
    grid.append(card);
  });

  block.replaceChildren(header, grid);
}
