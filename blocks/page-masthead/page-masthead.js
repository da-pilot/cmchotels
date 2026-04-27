/**
 * page-masthead — standard page hero (eyebrow + headline + lede ± buttons)
 *
 * Authoring rows (positional):
 *   1. Eyebrow text
 *   2. Headline (<h1>)
 *   3. Lede paragraph
 *   4. (optional) CTA cell with one or more <strong><a>/<em><a> button anchors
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

  const ledeCell = rows[2]?.firstElementChild;
  if (ledeCell && ledeCell.textContent.trim()) {
    const p = document.createElement('p');
    p.className = 'lede';
    p.append(...ledeCell.childNodes);
    container.append(p);
  }

  const ctaCell = rows[3]?.firstElementChild;
  if (ctaCell && ctaCell.textContent.trim()) {
    const actions = document.createElement('div');
    actions.className = 'btn-row';
    actions.append(...ctaCell.childNodes);
    container.append(actions);
  }

  block.replaceChildren(container);
}
