/**
 * home-masthead — homepage typographic hero
 *
 * Authoring rows (positional):
 *   1. Eyebrow text
 *   2. Verb statement words — pipe-separated tokens (e.g. "Develop|Acquire|Reposition|Manage")
 *   3. Lede paragraph
 *   4. CTA cell (one or more <strong><a>/<em><a> button anchors)
 *   5..N. Meta items: cell 1 = label, cell 2 = value
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const eyebrowText = rows[0]?.firstElementChild?.textContent.trim();
  if (eyebrowText) {
    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowText;
    container.append(eyebrow);
  }

  const verbsText = rows[1]?.firstElementChild?.textContent.trim();
  if (verbsText) {
    const h1 = document.createElement('h1');
    h1.className = 'verb-statement';
    const words = verbsText.split('|').map((w) => w.trim()).filter(Boolean);
    words.forEach((word) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = word;
      const stop = document.createElement('span');
      stop.className = 'stop';
      stop.textContent = '.';
      span.append(stop);
      h1.append(span);
    });
    container.append(h1);
  }

  const ledeRow = document.createElement('div');
  ledeRow.className = 'lede-row';

  const ledeCell = rows[2]?.firstElementChild;
  if (ledeCell && ledeCell.textContent.trim()) {
    const p = document.createElement('p');
    p.className = 'lede';
    p.append(...ledeCell.childNodes);
    ledeRow.append(p);
  }

  const ctaCell = rows[3]?.firstElementChild;
  if (ctaCell && ctaCell.textContent.trim()) {
    const actions = document.createElement('div');
    actions.className = 'actions btn-row';
    actions.append(...ctaCell.childNodes);
    ledeRow.append(actions);
  }

  if (ledeRow.childElementCount) container.append(ledeRow);

  const metaRows = rows.slice(4);
  if (metaRows.length) {
    const meta = document.createElement('div');
    meta.className = 'meta';
    metaRows.forEach((row) => {
      const cells = [...row.children];
      const label = cells[0]?.textContent.trim();
      const value = cells[1]?.textContent.trim();
      if (!label && !value) return;
      const item = document.createElement('div');
      const b = document.createElement('b');
      b.textContent = label || '';
      item.append(b, document.createTextNode(value ? ` · ${value}` : ''));
      meta.append(item);
    });
    if (meta.childElementCount) container.append(meta);
  }

  block.replaceChildren(container);
}
