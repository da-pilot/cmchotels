/* posture-quote — philanthropy.html posture-statement (split mezzanine band)
 *
 * Authoring shape (one row, four cells):
 *   row 1: eyebrow | headline | description | picture
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const cells = [...rows[0].children];
  const [eyebrowCell, headCell, descCell, picCell] = cells;

  const inner = document.createElement('div');
  inner.className = 'posture-quote-inner';

  const text = document.createElement('div');
  text.className = 'text';

  if (eyebrowCell && eyebrowCell.textContent.trim()) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowCell.textContent.trim();
    text.append(eyebrow);
  }

  if (headCell && headCell.textContent.trim()) {
    const h2 = document.createElement('h2');
    h2.textContent = headCell.textContent.trim();
    text.append(h2);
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

  inner.append(text);

  const imageDiv = document.createElement('div');
  imageDiv.className = 'image';
  if (picCell) {
    const pic = picCell.querySelector('picture, img');
    if (pic) imageDiv.append(pic);
  }
  inner.append(imageDiv);

  block.replaceChildren(inner);
}
