/**
 * sub-pages — about-us sub-pages tile grid
 *
 * Authoring rows (positional):
 *   1. Header: cell 1 = eyebrow, cell 2 = section headline
 *   2..N. Each tile row:
 *         cell 1 = link (href becomes the tile's href)
 *         cell 2 = title text
 *         cell 3 = description paragraph
 *         cell 4 = CTA label (e.g. "Read more")
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const [headerRow, ...tileRows] = rows;
  const headerCells = [...(headerRow?.children ?? [])];

  const eyebrowText = headerCells[0]?.textContent.trim();
  if (eyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowText;
    container.append(eyebrow);
  }

  const headlineCell = headerCells[1];
  if (headlineCell && headlineCell.textContent.trim()) {
    const h2 = document.createElement('h2');
    h2.className = 'section-title';
    h2.append(...headlineCell.childNodes);
    container.append(h2);
  }

  const grid = document.createElement('div');
  grid.className = 'sub-page-grid';

  tileRows.forEach((row) => {
    const cells = [...row.children];
    const linkEl = cells[0]?.querySelector('a');
    const href = linkEl?.getAttribute('href') ?? '#';

    const a = document.createElement('a');
    a.className = 'sub-page-tile';
    a.href = href;

    const titleText = cells[1]?.textContent.trim();
    if (titleText) {
      const h3 = document.createElement('h3');
      h3.textContent = titleText;
      a.append(h3);
    }

    const descCell = cells[2];
    if (descCell && descCell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...descCell.childNodes);
      a.append(p);
    }

    const ctaText = cells[3]?.textContent.trim() || 'Read more';
    const arrowRow = document.createElement('div');
    arrowRow.className = 'arrow-row';
    const span = document.createElement('span');
    span.textContent = ctaText;
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrowRow.append(span, arrow);
    a.append(arrowRow);

    grid.append(a);
  });

  container.append(grid);
  block.replaceChildren(container);
}
