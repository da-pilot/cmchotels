/**
 * visit — contact-us address/visit panel
 *
 * Authoring rows (positional):
 *   1. Eyebrow text
 *   2. Section headline (<h2>)
 *   3. Map image cell (<picture>/<img>)
 *   4. Info heading
 *   5. Info lede paragraph
 *   6..N. Detail rows: cell 1 = label (e.g. "Address"), cell 2 = value (HTML allowed)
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
    const h2 = document.createElement('h2');
    h2.className = 'section-title';
    h2.append(...headlineCell.childNodes);
    container.append(h2);
  }

  const grid = document.createElement('div');
  grid.className = 'visit-grid';

  // Map / image
  const map = document.createElement('div');
  map.className = 'map';
  const pic = rows[2]?.firstElementChild?.querySelector('picture, img');
  if (pic) map.append(pic);
  grid.append(map);

  // Info column
  const info = document.createElement('div');
  info.className = 'info';

  const infoHeadingText = rows[3]?.firstElementChild?.textContent.trim();
  if (infoHeadingText) {
    const h3 = document.createElement('h3');
    h3.textContent = infoHeadingText;
    info.append(h3);
  }

  const infoLedeCell = rows[4]?.firstElementChild;
  if (infoLedeCell && infoLedeCell.textContent.trim()) {
    const p = document.createElement('p');
    p.className = 'info-lede';
    p.append(...infoLedeCell.childNodes);
    info.append(p);
  }

  const detailRows = rows.slice(5);
  detailRows.forEach((row) => {
    const cells = [...row.children];
    const label = cells[0]?.textContent.trim();
    const valueCell = cells[1];
    if (!label && !valueCell?.textContent.trim()) return;

    const item = document.createElement('div');
    item.className = 'item';

    const k = document.createElement('span');
    k.className = 'k';
    k.textContent = label || '';

    const v = document.createElement('span');
    v.className = 'v';
    if (valueCell) v.append(...valueCell.childNodes);

    item.append(k, v);
    info.append(item);
  });

  grid.append(info);
  container.append(grid);
  block.replaceChildren(container);
}
