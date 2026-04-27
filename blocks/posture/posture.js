/**
 * Posture — opening posture / values panel for the Careers page.
 *
 * Authoring shape (rows of cells):
 *   row 1 (cell 1) = eyebrow text
 *   row 2 (cell 1) = <h2>headline</h2>
 *   row 3 (cell 1) = lede paragraph(s)
 *   row 4 (optional) = image (cell 1) + image caption text (cell 2)
 *
 * Renders the prototype's mezzanine band split: copy on the left, image on
 * the right.
 */
export default async function decorate(block) {
  const rows = [...block.children];

  const eyebrowRow = rows[0];
  const headingRow = rows[1];
  const ledeRow = rows[2];
  const imageRow = rows[3];

  const wrap = document.createElement('div');
  wrap.className = 'posture-container';

  const split = document.createElement('div');
  split.className = 'posture-split';

  const copy = document.createElement('div');
  copy.className = 'posture-copy';

  if (eyebrowRow) {
    const eyebrowCell = eyebrowRow.firstElementChild;
    if (eyebrowCell) {
      const eyebrow = document.createElement('span');
      eyebrow.className = 'posture-eyebrow';
      eyebrow.textContent = (eyebrowCell.textContent || '').trim();
      copy.append(eyebrow);
    }
  }

  if (headingRow) {
    const cell = headingRow.firstElementChild;
    const heading = cell?.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading) {
      const h2 = document.createElement('h2');
      h2.className = 'posture-heading';
      h2.innerHTML = heading.innerHTML;
      copy.append(h2);
    } else if (cell) {
      const h2 = document.createElement('h2');
      h2.className = 'posture-heading';
      h2.textContent = (cell.textContent || '').trim();
      copy.append(h2);
    }
  }

  if (ledeRow) {
    const cell = ledeRow.firstElementChild;
    if (cell) {
      [...cell.children].forEach((p) => {
        const node = p.cloneNode(true);
        node.classList.add('posture-lede');
        copy.append(node);
      });
    }
  }

  split.append(copy);

  const figure = document.createElement('div');
  figure.className = 'posture-figure';

  let imgEl = null;
  let captionText = '';
  if (imageRow) {
    const cells = [...imageRow.children];
    imgEl = cells[0]?.querySelector('picture, img');
    captionText = (cells[1]?.textContent || '').trim();
  }

  if (imgEl) {
    figure.append(imgEl.cloneNode(true));
    if (captionText) {
      const label = document.createElement('div');
      label.className = 'posture-caption';
      label.textContent = captionText;
      figure.append(label);
    }
  } else {
    // Branded placeholder when no image was authored.
    figure.classList.add('is-placeholder');
    if (captionText) {
      const label = document.createElement('div');
      label.className = 'posture-caption';
      label.textContent = captionText;
      figure.append(label);
    }
  }

  split.append(figure);
  wrap.append(split);

  block.replaceChildren(wrap);
}
