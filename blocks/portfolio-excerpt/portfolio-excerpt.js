/**
 * portfolio-excerpt — shared property grid (header + 4 cards)
 *
 * Authoring rows (positional):
 *   1. Header: cell 1 = eyebrow, cell 2 = headline, cell 3 = "view all" CTA (<em><a>)
 *   2..N. Each card row:
 *         cell 1 = <picture>/<img>
 *         cell 2 = meta-line text (e.g. "Managed · Full-service · 2018")
 *         cell 3 = property name
 *         cell 4 = city / keys (e.g. "Cary, NC · 295 keys")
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
  grid.className = 'property-grid';

  cardRows.forEach((row) => {
    const cells = [...row.children];
    const card = document.createElement('article');
    card.className = 'property-card';

    const imageCell = cells[0];
    const image = document.createElement('div');
    image.className = 'image';
    const pic = imageCell?.querySelector('picture, img');
    if (pic) image.append(pic);
    card.append(image);

    const body = document.createElement('div');
    body.className = 'body';

    const metaText = cells[1]?.textContent.trim();
    if (metaText) {
      const meta = document.createElement('div');
      meta.className = 'meta-line';
      meta.textContent = metaText;
      body.append(meta);
    }

    const nameText = cells[2]?.textContent.trim();
    if (nameText) {
      const h3 = document.createElement('h3');
      h3.textContent = nameText;
      body.append(h3);
    }

    const cityText = cells[3]?.textContent.trim();
    if (cityText) {
      const city = document.createElement('div');
      city.className = 'city';
      city.textContent = cityText;
      body.append(city);
    }

    card.append(body);
    grid.append(card);
  });

  container.append(grid);
  block.replaceChildren(container);
}
