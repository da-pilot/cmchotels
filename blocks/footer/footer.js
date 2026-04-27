import { getConfig, getMetadata } from '../../scripts/ak.js';
import { loadFragment } from '../fragment/fragment.js';

const FOOTER_PATH = '/fragments/nav/footer';

/**
 * Footer — site chrome
 *
 * Loads the footer fragment, then identifies columns structurally (NOT by
 * class — EDS strips classes from default content) and rebuilds the layout:
 *   - Brand column: contains the logo (<picture>) + colophon paragraph
 *   - Link columns: contain an <h4> + <ul>
 *   - Legal column: the LAST column without a list (paragraphs only)
 */
export default async function init(el) {
  const { locale } = getConfig();
  const footerMeta = getMetadata('footer');
  const path = footerMeta || FOOTER_PATH;

  let fragment;
  try {
    fragment = await loadFragment(`${locale.prefix}${path}`);
  } catch (e) {
    throw Error(e);
  }

  const root = fragment.querySelector('.section') || fragment;
  const wrapper = root.querySelector(':scope > .default-content, :scope > div') || root;
  const cols = [...wrapper.children].filter((c) => c.tagName === 'DIV');

  const brandCol = cols.find((c) => c.querySelector('picture, img'));
  const linkCols = cols.filter((c) => c !== brandCol && c.querySelector('ul'));
  const legalCol = cols.find((c) => c !== brandCol && !c.querySelector('ul'));

  const container = document.createElement('div');
  container.className = 'footer-container';

  if (brandCol) {
    const brand = document.createElement('div');
    brand.className = 'brand';
    const logoAnchor = brandCol.querySelector('a');
    if (logoAnchor) {
      const lockup = logoAnchor.cloneNode(true);
      lockup.classList.add('lockup');
      brand.append(lockup);
    }
    [...brandCol.querySelectorAll('p')].forEach((p) => {
      if (!p.querySelector('picture, img, a')) brand.append(p.cloneNode(true));
    });
    container.append(brand);
  }

  linkCols.forEach((col) => {
    const colEl = document.createElement('div');
    colEl.className = 'col';
    const heading = col.querySelector('h2, h3, h4, h5');
    const list = col.querySelector('ul');
    if (heading) colEl.append(heading.cloneNode(true));
    if (list) colEl.append(list.cloneNode(true));
    container.append(colEl);
  });

  if (legalCol) {
    const legal = document.createElement('div');
    legal.className = 'legal';
    [...legalCol.querySelectorAll('p')].forEach((p) => {
      const div = document.createElement('div');
      div.innerHTML = p.innerHTML;
      legal.append(div);
    });
    container.append(legal);
  }

  el.replaceChildren(container);
}
