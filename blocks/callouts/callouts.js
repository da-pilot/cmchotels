/**
 * callouts — shared 4-stat band
 *
 * Authoring rows (positional):
 *   1. Eyebrow (text)
 *   2..N. Each subsequent row = one callout: cell 1 = value, cell 2 = description
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const [eyebrowRow, ...itemRows] = rows;
  const eyebrowCell = eyebrowRow?.firstElementChild;
  if (eyebrowCell && eyebrowCell.textContent.trim()) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowCell.textContent.trim();
    container.append(eyebrow);
  }

  const grid = document.createElement('div');
  grid.className = 'callouts-grid';

  itemRows.forEach((row) => {
    const cells = [...row.children];
    const value = cells[0]?.textContent.trim() ?? '';
    const desc = cells[1]?.textContent.trim() ?? '';
    const item = document.createElement('div');
    item.className = 'callout';
    const v = document.createElement('div');
    v.className = 'v';
    v.textContent = value;
    const d = document.createElement('div');
    d.className = 'd';
    d.textContent = desc;
    item.append(v, d);
    grid.append(item);
  });

  container.append(grid);
  block.replaceChildren(container);
}
