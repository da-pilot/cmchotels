/**
 * about-masthead — about-us two-column lede masthead
 *
 * Authoring rows (positional):
 *   1. Eyebrow text
 *   2. Headline (<h1>)
 *   3. Lede column 1 (paragraph)
 *   4. Lede column 2 (paragraph)
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const eyebrowText = rows[0]?.firstElementChild?.textContent.trim();
  if (eyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowText;
    container.append(eyebrow);
  }

  const headlineCell = rows[1]?.firstElementChild;
  if (headlineCell && headlineCell.textContent.trim()) {
    const h1 = document.createElement('h1');
    h1.className = 'display';
    h1.append(...headlineCell.childNodes);
    container.append(h1);
  }

  const ledeGrid = document.createElement('div');
  ledeGrid.className = 'lede-grid';

  [rows[2], rows[3]].forEach((row) => {
    const cell = row?.firstElementChild;
    if (!cell || !cell.textContent.trim()) return;
    const p = document.createElement('p');
    p.className = 'lede';
    p.append(...cell.childNodes);
    ledeGrid.append(p);
  });

  if (ledeGrid.childElementCount) container.append(ledeGrid);

  block.replaceChildren(container);
}
