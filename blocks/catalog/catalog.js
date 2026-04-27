/* catalog — portfolio.html property catalog grid
 *
 * Authoring shape (one row per property, six cells):
 *   row N: picture | flag-and-category | engagement | name | location | meta
 *
 * Example:
 *   <picture> | Westin · Full-service | Managed | Westin Raleigh-Durham Airport | Cary, NC | 295 keys · 2018
 *
 * Last row, if it contains a single cell that is NOT a property card
 * (no <picture> and few cells), is rendered as the catalog footnote.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  const inner = document.createElement('div');
  inner.className = 'catalog-inner';

  const grid = document.createElement('div');
  grid.className = 'catalog-grid';

  let footnoteRow = null;
  // detect footnote: last row with exactly 1 cell and no picture
  if (rows.length) {
    const last = rows[rows.length - 1];
    const lastCells = [...last.children];
    if (lastCells.length === 1 && !last.querySelector('picture, img')) {
      footnoteRow = last;
      rows.pop();
    }
  }

  rows.forEach((row) => {
    const cells = [...row.children];
    const article = document.createElement('article');
    article.className = 'catalog-card';

    const [picCell, topLeftCell, topRightCell, nameCell, locCell, metaCell] = cells;

    const imageDiv = document.createElement('div');
    imageDiv.className = 'image';
    if (picCell) {
      const pic = picCell.querySelector('picture, img');
      if (pic) imageDiv.append(pic);
    }
    article.append(imageDiv);

    const body = document.createElement('div');
    body.className = 'body';

    if (topLeftCell || topRightCell) {
      const topRow = document.createElement('div');
      topRow.className = 'top-row';
      const left = document.createElement('span');
      left.textContent = topLeftCell ? topLeftCell.textContent.trim() : '';
      const right = document.createElement('span');
      right.textContent = topRightCell ? topRightCell.textContent.trim() : '';
      topRow.append(left, right);
      body.append(topRow);
    }

    if (nameCell) {
      const h3 = document.createElement('h3');
      h3.textContent = nameCell.textContent.trim();
      body.append(h3);
    }

    if (locCell || metaCell) {
      const metaRow = document.createElement('div');
      metaRow.className = 'meta-row';
      const key = document.createElement('span');
      key.className = 'key';
      key.textContent = locCell ? locCell.textContent.trim() : '';
      const val = document.createElement('span');
      val.textContent = metaCell ? metaCell.textContent.trim() : '';
      metaRow.append(key, val);
      body.append(metaRow);
    }

    article.append(body);
    grid.append(article);
  });

  inner.append(grid);

  if (footnoteRow) {
    const note = document.createElement('p');
    note.className = 'footnote';
    note.textContent = footnoteRow.textContent.trim();
    inner.append(note);
  }

  block.replaceChildren(inner);
}
