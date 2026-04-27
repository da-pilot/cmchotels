/* pull-quote — striving-for-excellence.html
 *
 * Authoring shape (one-cell rows):
 *   row 1: quote text
 *   row 2: attribution (citation)
 */
export default async function decorate(block) {
  const rows = [...block.children];
  const inner = document.createElement('div');
  inner.className = 'pull-quote-inner';

  const quoteText = rows[0] ? rows[0].textContent.trim() : '';
  const citeText = rows[1] ? rows[1].textContent.trim() : '';

  if (quoteText) {
    const bq = document.createElement('blockquote');
    bq.textContent = quoteText;
    inner.append(bq);
  }

  if (citeText) {
    const cite = document.createElement('cite');
    cite.textContent = citeText;
    inner.append(cite);
  }

  block.replaceChildren(inner);
}
