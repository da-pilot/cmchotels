/**
 * Services — scope-of-services grid (Management page)
 *
 * Authoring shape:
 *   row 1, cell 1 = eyebrow text
 *   row 2, cell 1 = <h2> section title
 *   rows 3..N     = service cards: cells `<h3>title</h3> | description text`
 *
 * Renders as a 2-column walnut-hairline grid of service tiles preceded by
 * an eyebrow and section title.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const intro = document.createElement('div');
  intro.className = 'services-intro';

  // Row 1 = eyebrow
  const eyebrowRow = rows.shift();
  if (eyebrowRow) {
    const eyebrowText = eyebrowRow.textContent.trim();
    if (eyebrowText) {
      const eyebrow = document.createElement('span');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = eyebrowText;
      intro.append(eyebrow);
    }
  }

  // Row 2 = section title (heading lives inside cell)
  const titleRow = rows.shift();
  if (titleRow) {
    const heading = titleRow.querySelector('h1, h2, h3, h4');
    if (heading) {
      const h = heading.cloneNode(true);
      h.classList.add('services-title');
      intro.append(h);
    }
  }

  // Remaining rows = service cards
  const grid = document.createElement('div');
  grid.className = 'services-grid';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const card = document.createElement('div');
    card.className = 'services-card';

    const titleCell = cells[0];
    const descCell = cells[1];

    if (titleCell) {
      const heading = titleCell.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        const h3 = document.createElement('h3');
        h3.innerHTML = heading.innerHTML;
        card.append(h3);
      } else {
        const h3 = document.createElement('h3');
        h3.innerHTML = titleCell.innerHTML.trim();
        card.append(h3);
      }
    }

    if (descCell) {
      const p = document.createElement('p');
      p.innerHTML = descCell.innerHTML.trim();
      card.append(p);
    }

    grid.append(card);
  });

  block.replaceChildren(intro, grid);
}
