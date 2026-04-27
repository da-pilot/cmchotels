/**
 * Roles — engagement-model cards (Construction page)
 *
 * Authoring shape:
 *   row 1, cell 1 = eyebrow text
 *   row 2, cell 1 = <h2> section title
 *   rows 3..N     = role cards: cells `mode-tag | <h3>title</h3> | description | bullet list (<ul>)`
 *
 * Renders as a 2-column walnut-hairline grid of role tiles.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const intro = document.createElement('div');
  intro.className = 'roles-intro';

  const eyebrowRow = rows.shift();
  if (eyebrowRow) {
    const text = eyebrowRow.textContent.trim();
    if (text) {
      const eyebrow = document.createElement('span');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = text;
      intro.append(eyebrow);
    }
  }

  const titleRow = rows.shift();
  if (titleRow) {
    const heading = titleRow.querySelector('h1, h2, h3, h4');
    if (heading) {
      const h = heading.cloneNode(true);
      h.classList.add('roles-title');
      intro.append(h);
    }
  }

  const grid = document.createElement('div');
  grid.className = 'roles-grid';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const card = document.createElement('div');
    card.className = 'roles-card';

    const tagCell = cells[0];
    if (tagCell && tagCell.textContent.trim()) {
      const tag = document.createElement('span');
      tag.className = 'roles-tag';
      tag.textContent = tagCell.textContent.trim();
      card.append(tag);
    }

    const titleCell = cells[1];
    if (titleCell) {
      const heading = titleCell.querySelector('h1, h2, h3, h4, h5, h6');
      const h3 = document.createElement('h3');
      h3.innerHTML = heading ? heading.innerHTML : titleCell.innerHTML.trim();
      card.append(h3);
    }

    const descCell = cells[2];
    if (descCell && descCell.textContent.trim()) {
      const p = document.createElement('p');
      p.innerHTML = descCell.innerHTML.trim();
      card.append(p);
    }

    const bulletsCell = cells[3];
    if (bulletsCell) {
      const ul = bulletsCell.querySelector('ul, ol');
      if (ul) card.append(ul.cloneNode(true));
    }

    grid.append(card);
  });

  block.replaceChildren(intro, grid);
}
