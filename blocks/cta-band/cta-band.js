/**
 * cta-band — shared closing CTA band
 *
 * Authoring rows (positional):
 *   1. Headline (<h2> recommended)
 *   2. CTAs (one or more <strong><a>/<em><a> button anchors)
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const headlineCell = rows[0]?.firstElementChild;
  if (headlineCell) {
    const headline = document.createElement('div');
    headline.className = 'cta-band-headline';
    headline.append(...headlineCell.childNodes);
    container.append(headline);
  }

  const ctaCell = rows[1]?.firstElementChild;
  if (ctaCell) {
    const actions = document.createElement('div');
    actions.className = 'btn-row';
    actions.append(...ctaCell.childNodes);
    container.append(actions);
  }

  block.replaceChildren(container);
}
