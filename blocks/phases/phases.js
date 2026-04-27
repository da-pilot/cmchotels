/**
 * Phases — numbered development lifecycle grid (Development page)
 *
 * Authoring shape:
 *   row 1, cell 1 = eyebrow text
 *   row 2, cell 1 = <h2> section title
 *   rows 3..N     = phase cards: cells `<h3>title</h3> | description text`
 *
 * Renders a 4-up grid with auto-numbered phases (01..NN).
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const intro = document.createElement('div');
  intro.className = 'phases-intro';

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
      h.classList.add('phases-title');
      intro.append(h);
    }
  }

  const grid = document.createElement('div');
  grid.className = 'phases-grid';

  rows.forEach((row, i) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const card = document.createElement('div');
    card.className = 'phases-card';

    const num = document.createElement('div');
    num.className = 'phases-num';
    num.textContent = String(i + 1).padStart(2, '0');
    card.append(num);

    const titleCell = cells[0];
    const descCell = cells[1];

    if (titleCell) {
      const heading = titleCell.querySelector('h1, h2, h3, h4, h5, h6');
      const h3 = document.createElement('h3');
      h3.innerHTML = heading ? heading.innerHTML : titleCell.innerHTML.trim();
      card.append(h3);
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
