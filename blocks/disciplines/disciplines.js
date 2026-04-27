/**
 * disciplines — homepage 3-up numbered grid
 *
 * Authoring rows (positional):
 *   1. Header: cell 1 = eyebrow, cell 2 = headline, cell 3 = lede
 *   2..N. Each discipline row:
 *         cell 1 = number (e.g. "01")
 *         cell 2 = title
 *         cell 3 = description paragraph
 *         cell 4 = "more" link cell (plain <a>)
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const [headerRow, ...itemRows] = rows;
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

  const ledeCell = headerCells[2];
  if (ledeCell && ledeCell.textContent.trim()) {
    const p = document.createElement('p');
    p.className = 'lede';
    p.append(...ledeCell.childNodes);
    container.append(p);
  }

  const grid = document.createElement('div');
  grid.className = 'disciplines-grid';

  itemRows.forEach((row) => {
    const cells = [...row.children];
    const item = document.createElement('div');
    item.className = 'discipline';

    const num = document.createElement('div');
    num.className = 'num';
    num.textContent = cells[0]?.textContent.trim() ?? '';
    item.append(num);

    const titleText = cells[1]?.textContent.trim();
    if (titleText) {
      const h3 = document.createElement('h3');
      h3.textContent = titleText;
      item.append(h3);
    }

    const descCell = cells[2];
    if (descCell && descCell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...descCell.childNodes);
      item.append(p);
    }

    const moreCell = cells[3];
    const link = moreCell?.querySelector('a');
    if (link) {
      const more = document.createElement('div');
      more.className = 'more';
      more.append(link.cloneNode(true));
      const arrow = document.createElement('span');
      arrow.className = 'arrow';
      more.append(arrow);
      item.append(more);
    }

    grid.append(item);
  });

  container.append(grid);
  block.replaceChildren(container);
}
