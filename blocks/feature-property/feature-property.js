/**
 * feature-property — homepage 5fr/7fr image+text band
 *
 * Authoring rows (positional):
 *   1. Eyebrow text
 *   2. Headline (<h2>)
 *   3. Body paragraph
 *   4. CTA cell (button anchor)
 *   5. Image cell (<picture>/<img>)
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const grid = document.createElement('div');
  grid.className = 'feature-property-grid';

  const text = document.createElement('div');
  text.className = 'text';

  const eyebrowText = rows[0]?.firstElementChild?.textContent.trim();
  if (eyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowText;
    text.append(eyebrow);

    const hairline = document.createElement('div');
    hairline.className = 'hairline';
    text.append(hairline);
  }

  const headlineCell = rows[1]?.firstElementChild;
  if (headlineCell && headlineCell.textContent.trim()) {
    const h2 = document.createElement('h2');
    h2.append(...headlineCell.childNodes);
    text.append(h2);
  }

  const bodyCell = rows[2]?.firstElementChild;
  if (bodyCell && bodyCell.textContent.trim()) {
    if (bodyCell.children.length) {
      [...bodyCell.children].forEach((node) => text.append(node.cloneNode(true)));
    } else {
      const p = document.createElement('p');
      p.textContent = bodyCell.textContent.trim();
      text.append(p);
    }
  }

  const ctaCell = rows[3]?.firstElementChild;
  if (ctaCell && ctaCell.textContent.trim()) {
    const actions = document.createElement('div');
    actions.className = 'btn-row';
    actions.append(...ctaCell.childNodes);
    text.append(actions);
  }

  grid.append(text);

  const imageCell = rows[4]?.firstElementChild;
  const pic = imageCell?.querySelector('picture, img');
  if (pic) {
    const image = document.createElement('div');
    image.className = 'image';
    image.append(pic);
    grid.append(image);
  }

  container.append(grid);
  block.replaceChildren(container);
}
