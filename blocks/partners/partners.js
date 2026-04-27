/* partners — philanthropy.html partner organisations grid
 *
 * Authoring shape:
 *   row 1 (header): eyebrow | section title
 *   row 2..N (partner cards, five cells):
 *     picture | since-line | name | description | footnote
 *
 * The footnote cell holds key/value lines (one per <p>):
 *   Annual contribution: $80,000
 *   Board service: Charles M. Coddington
 * The key (before the colon) is rendered <b>; the value follows.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const inner = document.createElement('div');
  inner.className = 'partners-inner';

  const headerRow = rows.shift();
  const headerCells = [...headerRow.children];
  if (headerCells[0] && headerCells[0].textContent.trim()) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = headerCells[0].textContent.trim();
    inner.append(eyebrow);
  }
  if (headerCells[1] && headerCells[1].textContent.trim()) {
    const h2 = document.createElement('h2');
    h2.className = 'section-title';
    h2.textContent = headerCells[1].textContent.trim();
    inner.append(h2);
  }

  const grid = document.createElement('div');
  grid.className = 'partner-grid';

  rows.forEach((row) => {
    const cells = [...row.children];
    const [picCell, sinceCell, nameCell, descCell, footCell] = cells;

    const article = document.createElement('article');
    article.className = 'partner';

    const imageDiv = document.createElement('div');
    imageDiv.className = 'image';
    if (picCell) {
      const pic = picCell.querySelector('picture, img');
      if (pic) imageDiv.append(pic);
    }
    article.append(imageDiv);

    if (sinceCell && sinceCell.textContent.trim()) {
      const since = document.createElement('span');
      since.className = 'since';
      since.textContent = sinceCell.textContent.trim();
      article.append(since);
    }

    if (nameCell && nameCell.textContent.trim()) {
      const h3 = document.createElement('h3');
      h3.textContent = nameCell.textContent.trim();
      article.append(h3);
    }

    if (descCell) {
      const ps = [...descCell.querySelectorAll('p')];
      if (ps.length) {
        ps.forEach((p) => article.append(p.cloneNode(true)));
      } else if (descCell.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = descCell.textContent.trim();
        article.append(p);
      }
    }

    if (footCell) {
      const lines = [...footCell.querySelectorAll('p')]
        .map((p) => p.textContent.trim())
        .filter(Boolean);
      if (lines.length) {
        const foot = document.createElement('div');
        foot.className = 'footnote';
        lines.forEach((line, i) => {
          const sepIdx = line.indexOf(':');
          if (sepIdx === -1) {
            foot.append(document.createTextNode(line));
          } else {
            const k = line.slice(0, sepIdx).trim();
            const v = line.slice(sepIdx + 1).trim();
            const b = document.createElement('b');
            b.textContent = k;
            foot.append(b, ` · ${v}`);
          }
          if (i < lines.length - 1) foot.append(document.createElement('br'));
        });
        article.append(foot);
      }
    }

    grid.append(article);
  });

  inner.append(grid);
  block.replaceChildren(inner);
}
