/**
 * principals-excerpt — shared principal grid (header + 3 cards)
 *
 * Authoring rows (positional):
 *   1. Header: cell 1 = eyebrow, cell 2 = headline, cell 3 = "view all" CTA (<em><a>)
 *   2..N. Each card row:
 *         cell 1 = portrait <picture>/<img>
 *         cell 2 = name
 *         cell 3 = role
 *         cell 4 = bio paragraph
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const [headerRow, ...cardRows] = rows;
  const header = document.createElement('div');
  header.className = 'flex-header';

  const headerCells = [...(headerRow?.children ?? [])];
  const left = document.createElement('div');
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
  header.append(left);

  const ctaCell = headerCells[2];
  if (ctaCell && ctaCell.textContent.trim()) {
    const ctaWrap = document.createElement('div');
    ctaWrap.className = 'header-cta';
    ctaWrap.append(...ctaCell.childNodes);
    header.append(ctaWrap);
  }
  container.append(header);

  const grid = document.createElement('div');
  grid.className = 'principal-grid';

  cardRows.forEach((row) => {
    const cells = [...row.children];
    const card = document.createElement('article');
    card.className = 'principal-card';

    const portrait = document.createElement('div');
    portrait.className = 'portrait';
    const pic = cells[0]?.querySelector('picture, img');
    if (pic) portrait.append(pic);
    card.append(portrait);

    const body = document.createElement('div');
    body.className = 'body';

    const nameText = cells[1]?.textContent.trim();
    if (nameText) {
      const name = document.createElement('div');
      name.className = 'name';
      name.textContent = nameText;
      body.append(name);
    }

    const roleText = cells[2]?.textContent.trim();
    if (roleText) {
      const role = document.createElement('div');
      role.className = 'role';
      role.textContent = roleText;
      body.append(role);
    }

    const bioCell = cells[3];
    if (bioCell && bioCell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...bioCell.childNodes);
      body.append(p);
    }

    card.append(body);
    grid.append(card);
  });

  container.append(grid);
  block.replaceChildren(container);
}
