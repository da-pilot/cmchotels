import { getConfig, getMetadata } from '../../scripts/ak.js';
import { loadFragment } from '../fragment/fragment.js';

const HEADER_PATH = '/fragments/nav/header';

/**
 * Header — site chrome
 *
 * Loads the header fragment, then identifies elements by structure (NOT by
 * class — EDS strips classes from default content in fragments) and rebuilds
 * the nav into the brand's lockup / nav-links / nav-cta shape.
 */
export default async function init(el) {
  const { locale } = getConfig();
  const headerMeta = getMetadata('header');
  const path = headerMeta || HEADER_PATH;

  let fragment;
  try {
    fragment = await loadFragment(`${locale.prefix}${path}`);
  } catch (e) {
    throw Error(e);
  }

  const root = fragment.querySelector('.section') || fragment;

  // Logo: first <picture> (or <img>); preserve its wrapping <a>.
  const picture = root.querySelector('picture, img');
  const logoAnchor = picture ? picture.closest('a') : null;

  // Nav list: first (and only) <ul>.
  const list = root.querySelector('ul');

  // CTA: last <a> not part of the logo and not inside the nav <ul>.
  const ctaAnchor = [...root.querySelectorAll('a')].reverse().find((a) => (
    !a.querySelector('picture, img') && !a.closest('ul')
  ));

  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Main');

  if (logoAnchor) {
    const lockup = logoAnchor.cloneNode(true);
    lockup.classList.add('lockup');
    if (!lockup.getAttribute('aria-label')) lockup.setAttribute('aria-label', 'CMC Hotels home');
    const wordmark = document.createElement('span');
    wordmark.className = 'wordmark';
    wordmark.textContent = 'CMC Hotels';
    lockup.append(wordmark);
    nav.append(lockup);
  }

  if (list) {
    const navLinks = document.createElement('div');
    navLinks.className = 'nav-links';
    [...list.children].forEach((li) => {
      const a = li.querySelector('a');
      if (a) navLinks.append(a.cloneNode(true));
    });
    nav.append(navLinks);
  }

  if (ctaAnchor) {
    const cta = ctaAnchor.cloneNode(true);
    cta.classList.add('nav-cta');
    nav.append(cta);
  }

  el.replaceChildren(nav);
}
