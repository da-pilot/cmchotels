/**
 * Reporting Cadence — schedule list on Mezzanine band (Management page)
 *
 * Authoring shape:
 *   row 1, cell 1 = eyebrow text
 *   row 2, cell 1 = <h2> section title
 *   rows 3..N     = cadence rows: cells `when | what | who`
 *
 * Renders as a hairline-separated 3-column list on the mezzanine band.
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const intro = document.createElement('div');
  intro.className = 'reporting-cadence-intro';

  const eyebrowRow = rows.shift();
  if (eyebrowRow) {
    const text = eyebrowRow.textContent.trim();
    if (text) {
      const eyebrow = document.createElement('span');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = text;
      intro.append(eyebrow);
    }
  }

  const titleRow = rows.shift();
  if (titleRow) {
    const heading = titleRow.querySelector('h1, h2, h3, h4');
    if (heading) {
      const h = heading.cloneNode(true);
      h.classList.add('reporting-cadence-title');
      intro.append(h);
    }
  }

  const list = document.createElement('div');
  list.className = 'reporting-cadence-list';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const item = document.createElement('div');
    item.className = 'reporting-cadence-row';

    const when = document.createElement('div');
    when.className = 'when';
    when.innerHTML = (cells[0]?.innerHTML || '').trim();

    const what = document.createElement('div');
    what.className = 'what';
    what.innerHTML = (cells[1]?.innerHTML || '').trim();

    const who = document.createElement('div');
    who.className = 'who';
    who.innerHTML = (cells[2]?.innerHTML || '').trim();

    item.append(when, what, who);
    list.append(item);
  });

  block.replaceChildren(intro, list);
}
