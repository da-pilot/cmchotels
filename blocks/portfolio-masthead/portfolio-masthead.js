/* portfolio-masthead — portfolio.html statistic count-statement
 *
 * Authoring shape (one-cell rows, in order):
 *   row 1: eyebrow text
 *   row 2..N-1: count-statement clauses, each "<num> <words>" — e.g.
 *     "28 properties", "12 cities", "Four flag families", "One firm"
 *     The leading digit run becomes <span class="num">…</span>; the rest
 *     becomes plain text. A walnut full-stop separates clauses.
 *   row N: lede paragraph
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const inner = document.createElement('div');
  inner.className = 'portfolio-masthead-inner';

  // First row: eyebrow
  const eyebrowText = rows[0].textContent.trim();
  if (eyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowText;
    inner.append(eyebrow);
  }

  // Last row: lede
  const ledeRow = rows[rows.length - 1];
  const ledeText = ledeRow.textContent.trim();

  // Middle rows: count-statement clauses
  const clauseRows = rows.slice(1, -1);
  if (clauseRows.length) {
    const h1 = document.createElement('h1');
    h1.className = 'count-statement';
    clauseRows.forEach((r, i) => {
      const text = r.textContent.trim();
      if (!text) return;
      const m = text.match(/^(\d+)\s+(.*)$/);
      if (m) {
        const numEl = document.createElement('span');
        numEl.className = 'num';
        numEl.textContent = m[1];
        h1.append(numEl, ` ${m[2]}`);
      } else {
        h1.append(document.createTextNode(text));
      }
      const stop = document.createElement('span');
      stop.className = 'stop';
      stop.textContent = '.';
      h1.append(stop);
      if (i < clauseRows.length - 1) h1.append(' ');
    });
    inner.append(h1);
  }

  if (ledeText) {
    const p = document.createElement('p');
    p.className = 'lede';
    p.textContent = ledeText;
    inner.append(p);
  }

  block.replaceChildren(inner);
}
