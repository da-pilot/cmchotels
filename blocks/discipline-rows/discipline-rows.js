/* discipline-rows — what-we-do.html "disciplines" section
 *
 * Authoring shape (one EDS row per discipline, six cells):
 *   row N: picture | number | headline | description | meta-list | CTA
 *
 * meta-list cell holds "Key: Value" lines (one per <p>) — e.g.:
 *   Principal: Anita Reyes
 *   Flag families: Marriott · Hilton · IHG · Westin
 *   Currently managed: 17 properties
 *
 * The CTA cell is a cell-anchor (decorateButton applies .btn-primary when wrapped
 * in <strong>). Even-indexed rows flip image to the left.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  const inner = document.createElement('div');
  inner.className = 'discipline-rows-inner';

  rows.forEach((row, idx) => {
    const cells = [...row.children];
    const article = document.createElement('article');
    article.className = `discipline-row${idx % 2 === 1 ? ' flip' : ''}`;

    const [picCell, numCell, headCell, descCell, metaCell, ctaCell] = cells;

    const imageDiv = document.createElement('div');
    imageDiv.className = 'image';
    if (picCell) {
      const pic = picCell.querySelector('picture, img');
      if (pic) imageDiv.append(pic);
    }

    const text = document.createElement('div');
    text.className = 'text';

    if (numCell) {
      const num = document.createElement('div');
      num.className = 'num';
      num.textContent = numCell.textContent.trim();
      text.append(num);
    }

    if (headCell) {
      const h2 = document.createElement('h2');
      h2.textContent = headCell.textContent.trim();
      text.append(h2);
    }

    if (descCell) {
      [...descCell.querySelectorAll('p')].forEach((p) => text.append(p.cloneNode(true)));
      if (!descCell.querySelector('p') && descCell.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = descCell.textContent.trim();
        text.append(p);
      }
    }

    if (metaCell) {
      const meta = document.createElement('div');
      meta.className = 'meta-list';
      const lines = [...metaCell.querySelectorAll('p')]
        .map((p) => p.textContent.trim())
        .filter(Boolean);
      lines.forEach((line) => {
        const sepIdx = line.indexOf(':');
        if (sepIdx === -1) return;
        const k = line.slice(0, sepIdx).trim();
        const v = line.slice(sepIdx + 1).trim();
        const item = document.createElement('div');
        const kEl = document.createElement('span');
        kEl.className = 'k';
        kEl.textContent = k;
        const vEl = document.createElement('span');
        vEl.className = 'v';
        vEl.textContent = v;
        item.append(kEl, vEl);
        meta.append(item);
      });
      if (meta.children.length) text.append(meta);
    }

    if (ctaCell) {
      const a = ctaCell.querySelector('a');
      if (a) {
        const btnRow = document.createElement('div');
        btnRow.className = 'btn-row';
        // Preserve <strong>/<em> wrapper so decorateButton picks up the variant.
        const wrap = ctaCell.querySelector('strong, em');
        btnRow.append(wrap ? wrap.cloneNode(true) : a.cloneNode(true));
        text.append(btnRow);
      }
    }

    // Flip rows: image right side becomes left
    if (idx % 2 === 1) {
      article.append(imageDiv, text);
    } else {
      article.append(text, imageDiv);
    }
    inner.append(article);
  });

  block.replaceChildren(inner);
}
