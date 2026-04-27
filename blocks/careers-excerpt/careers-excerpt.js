/**
 * careers-excerpt — homepage two-column careers list teaser
 *
 * Authoring rows (positional):
 *   1. Left column header: cell 1 = eyebrow, cell 2 = headline
 *   2..N (rows ending before the side panel marker):
 *      Each career row: cell 1 = title (link), cell 2 = property text
 *      The link's href applies to the whole row.
 *   Last 3 rows form the side panel:
 *      Row -3: side eyebrow
 *      Row -2: side paragraph
 *      Row -1: side CTA cell (button anchor)
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const grid = document.createElement('div');
  grid.className = 'careers-grid';

  const sideRows = rows.slice(-3);
  const headerRow = rows[0];
  const careerRows = rows.slice(1, rows.length - 3);

  // Left column
  const left = document.createElement('div');
  const headerCells = [...(headerRow?.children ?? [])];
  const eyebrowText = headerCells[0]?.textContent.trim();
  if (eyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowText;
    left.append(eyebrow);
  }
  const headlineCell = headerCells[1];
  if (headlineCell && headlineCell.textContent.trim()) {
    const h2 = document.createElement('h2');
    h2.className = 'section-title';
    h2.append(...headlineCell.childNodes);
    left.append(h2);
  }

  const list = document.createElement('div');
  list.className = 'career-list';
  careerRows.forEach((row) => {
    const cells = [...row.children];
    const linkEl = cells[0]?.querySelector('a');
    const href = linkEl?.getAttribute('href') ?? '#';
    const titleText = (linkEl?.textContent || cells[0]?.textContent || '').trim();
    const propertyText = cells[1]?.textContent.trim() ?? '';

    const a = document.createElement('a');
    a.className = 'career-row';
    a.href = href;

    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = titleText;

    const property = document.createElement('span');
    property.className = 'property';
    property.textContent = propertyText;

    const apply = document.createElement('span');
    apply.className = 'arrow-link';
    apply.append(document.createTextNode('Apply '));
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    apply.append(arrow);

    a.append(title, property, apply);
    list.append(a);
  });
  left.append(list);
  grid.append(left);

  // Right column (side panel)
  const right = document.createElement('div');

  const sideEyebrowText = sideRows[0]?.firstElementChild?.textContent.trim();
  if (sideEyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = sideEyebrowText;
    right.append(eyebrow);
  }

  const sideBodyCell = sideRows[1]?.firstElementChild;
  if (sideBodyCell && sideBodyCell.textContent.trim()) {
    const p = document.createElement('p');
    p.className = 'side-body';
    p.append(...sideBodyCell.childNodes);
    right.append(p);
  }

  const sideCtaCell = sideRows[2]?.firstElementChild;
  if (sideCtaCell && sideCtaCell.textContent.trim()) {
    const actions = document.createElement('div');
    actions.className = 'btn-row';
    actions.append(...sideCtaCell.childNodes);
    right.append(actions);
  }

  grid.append(right);

  container.append(grid);
  block.replaceChildren(container);
}
