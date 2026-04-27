/* timeline — history.html milestones
 *
 * Authoring shape (one row per milestone, four cells):
 *   row N: year | headline | description | meta-tag
 *
 * Example:
 *   1986 | CMC founded in Raleigh, NC | Charles M. Coddington opens… | Founding
 */
export default async function decorate(block) {
  const rows = [...block.children];
  const inner = document.createElement('div');
  inner.className = 'timeline-inner';

  rows.forEach((row) => {
    const cells = [...row.children];
    const [yearCell, headCell, descCell, tagCell] = cells;

    const entry = document.createElement('div');
    entry.className = 'timeline-entry';

    if (yearCell) {
      const year = document.createElement('h2');
      year.className = 'year';
      year.textContent = yearCell.textContent.trim();
      entry.append(year);
    }

    if (headCell) {
      const h3 = document.createElement('h3');
      h3.textContent = headCell.textContent.trim();
      entry.append(h3);
    }

    if (descCell) {
      const ps = [...descCell.querySelectorAll('p')];
      if (ps.length) {
        ps.forEach((p) => entry.append(p.cloneNode(true)));
      } else if (descCell.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = descCell.textContent.trim();
        entry.append(p);
      }
    }

    if (tagCell && tagCell.textContent.trim()) {
      const tag = document.createElement('span');
      tag.className = 'meta-tag';
      tag.textContent = tagCell.textContent.trim();
      entry.append(tag);
    }

    inner.append(entry);
  });

  block.replaceChildren(inner);
}
