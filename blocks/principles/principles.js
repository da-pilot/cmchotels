/* principles — striving-for-excellence.html numbered principles
 *
 * Authoring shape (one row per principle, four cells):
 *   row N: number | headline | description | tag
 *
 * If `number` is omitted (single-cell row pattern), the row index is used,
 * zero-padded to two digits.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  const inner = document.createElement('div');
  inner.className = 'principles-inner';

  rows.forEach((row, idx) => {
    const cells = [...row.children];
    let numCell;
    let headCell;
    let descCell;
    let tagCell;
    if (cells.length >= 4) {
      [numCell, headCell, descCell, tagCell] = cells;
    } else {
      // 3-cell variant: head | description | tag (number auto-generated)
      [headCell, descCell, tagCell] = cells;
    }

    const article = document.createElement('article');
    article.className = 'principle';

    const num = document.createElement('div');
    num.className = 'num';
    num.textContent = numCell ? numCell.textContent.trim() : String(idx + 1).padStart(2, '0');
    article.append(num);

    const text = document.createElement('div');
    text.className = 'text';

    if (headCell) {
      const h3 = document.createElement('h3');
      h3.textContent = headCell.textContent.trim();
      text.append(h3);
    }

    if (descCell) {
      const ps = [...descCell.querySelectorAll('p')];
      if (ps.length) {
        ps.forEach((p) => text.append(p.cloneNode(true)));
      } else if (descCell.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = descCell.textContent.trim();
        text.append(p);
      }
    }

    if (tagCell && tagCell.textContent.trim()) {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = tagCell.textContent.trim();
      text.append(tag);
    }

    article.append(text);
    inner.append(article);
  });

  block.replaceChildren(inner);
}
