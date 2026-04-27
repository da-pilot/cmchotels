/**
 * Profiles — principals page full profile grid.
 *
 * Authoring shape: each row is one principal profile.
 *   cell 1 = portrait image
 *   cell 2 = role label (small caps eyebrow)
 *   cell 3 = <h2> name
 *   cell 4 = bio paragraph(s)
 *   cell 5 = signature deals — a <ul> of "<strong>YEAR</strong> Title —
 *           <em>tag</em>" items
 *   cell 6 = contact links — anchors (email, LinkedIn, etc.)
 */
function buildDealItem(li) {
  const item = document.createElement('li');

  const yearEl = li.querySelector('strong, b');
  const tagEl = li.querySelector('em, i');

  const year = document.createElement('span');
  year.className = 'profiles-deal-year';
  year.textContent = yearEl ? (yearEl.textContent || '').trim() : '';

  const title = document.createElement('span');
  title.className = 'profiles-deal-title';

  const tag = document.createElement('span');
  tag.className = 'profiles-deal-tag';
  tag.textContent = tagEl ? (tagEl.textContent || '').trim() : '';

  // Title text = whatever is left after we strip year (strong) and tag (em).
  const clone = li.cloneNode(true);
  clone.querySelectorAll('strong, b, em, i').forEach((n) => n.remove());
  const rest = (clone.textContent || '').trim().replace(/^[—–-\s·]+|[—–-\s·]+$/g, '');
  title.textContent = rest;

  item.append(year, title, tag);
  return item;
}

function buildProfile(rowEl) {
  const cells = [...rowEl.children];
  const portraitCell = cells[0];
  const roleCell = cells[1];
  const nameCell = cells[2];
  const bioCell = cells[3];
  const dealsCell = cells[4];
  const contactCell = cells[5];

  const article = document.createElement('article');
  article.className = 'profiles-profile';

  // Portrait
  const portrait = document.createElement('div');
  portrait.className = 'profiles-portrait';
  const img = portraitCell?.querySelector('picture, img');
  if (img) {
    portrait.append(img.cloneNode(true));
  } else {
    portrait.classList.add('is-placeholder');
  }
  article.append(portrait);

  // Body
  const body = document.createElement('div');
  body.className = 'profiles-body';

  if (roleCell) {
    const role = document.createElement('span');
    role.className = 'profiles-role';
    role.textContent = (roleCell.textContent || '').trim();
    body.append(role);
  }

  if (nameCell) {
    const heading = nameCell.querySelector('h1, h2, h3, h4, h5, h6');
    const h2 = document.createElement('h2');
    h2.className = 'profiles-name';
    h2.innerHTML = heading ? heading.innerHTML : (nameCell.textContent || '').trim();
    body.append(h2);
  }

  if (bioCell) {
    [...bioCell.children].forEach((p) => {
      if (p.tagName === 'P') {
        const node = p.cloneNode(true);
        node.classList.add('profiles-bio');
        body.append(node);
      }
    });
    // Fallback: bare text in cell.
    if (!bioCell.querySelector('p') && bioCell.textContent.trim()) {
      const p = document.createElement('p');
      p.className = 'profiles-bio';
      p.textContent = bioCell.textContent.trim();
      body.append(p);
    }
  }

  if (dealsCell) {
    const list = dealsCell.querySelector('ul');
    if (list && list.children.length) {
      const wrap = document.createElement('div');
      wrap.className = 'profiles-deals';
      const h3 = document.createElement('h3');
      h3.className = 'profiles-deals-heading';
      h3.textContent = 'Signature deals';
      const ul = document.createElement('ul');
      [...list.children].forEach((li) => ul.append(buildDealItem(li)));
      wrap.append(h3, ul);
      body.append(wrap);
    }
  }

  if (contactCell) {
    const links = [...contactCell.querySelectorAll('a')];
    if (links.length) {
      const row = document.createElement('div');
      row.className = 'profiles-contact';
      links.forEach((a) => row.append(a.cloneNode(true)));
      body.append(row);
    }
  }

  article.append(body);
  return article;
}

export default async function decorate(block) {
  const rows = [...block.children];

  const wrap = document.createElement('div');
  wrap.className = 'profiles-container';

  rows.forEach((row) => {
    if (![...row.children].length) return;
    wrap.append(buildProfile(row));
  });

  block.replaceChildren(wrap);
}
