/**
 * Openings — careers job-openings list.
 *
 * Authoring shape: each row is one opening.
 *   cell 1 = job title
 *   cell 2 = property + location (e.g. "Hampton Inn Cary · Cary, NC")
 *           — leading text inside <strong> becomes the small "tag" label
 *           ("Property" or "Corporate"); following text is the location.
 *   cell 3 = type + discipline (e.g. "Salaried · Operations" or
 *           "Hourly · F&B"); the leading token before the dot becomes the
 *           filterable type ("Hourly" / "Salaried" / "Corporate").
 *   cell 4 = apply link <a>
 *
 * Listens for `cmc:job-filters:change` from the job-filters block and
 * filters rows by the `type` facet. Property facet is captured from the
 * event but not currently mapped to rows (see job-filters.js comment).
 */
const EVENT_NAME = 'cmc:job-filters:change';

function leadingToken(text) {
  if (!text) return '';
  const t = text.split(/[·•|]/)[0].trim();
  return t;
}

function buildRow(rowEl) {
  const cells = [...rowEl.children];

  const titleText = (cells[0]?.textContent || '').trim();
  const propertyCell = cells[1];
  const typeText = (cells[2]?.textContent || '').trim();
  const applyAnchor = cells[3]?.querySelector('a');

  const a = applyAnchor ? applyAnchor.cloneNode(true) : document.createElement('a');
  a.classList.add('openings-row');
  if (!a.getAttribute('href')) a.setAttribute('href', '#');

  const typeToken = leadingToken(typeText);
  if (typeToken) a.dataset.type = typeToken.toLowerCase();

  // Title
  const title = document.createElement('div');
  title.className = 'openings-title';
  title.textContent = titleText;

  // Property cell — separate the leading <strong> tag from the rest.
  const property = document.createElement('div');
  property.className = 'openings-property';
  if (propertyCell) {
    const tagEl = propertyCell.querySelector('strong, b');
    const tag = document.createElement('span');
    tag.className = 'openings-tag';
    if (tagEl) {
      tag.textContent = (tagEl.textContent || 'Property').trim();
      // Remove the strong from the cell clone so we can grab the rest.
      const remaining = propertyCell.cloneNode(true);
      remaining.querySelectorAll('strong, b').forEach((n) => n.remove());
      const rest = (remaining.textContent || '').trim();
      property.append(tag);
      const restNode = document.createElement('span');
      restNode.textContent = rest;
      property.append(restNode);
    } else {
      tag.textContent = 'Property';
      property.append(tag);
      const rest = document.createElement('span');
      rest.textContent = (propertyCell.textContent || '').trim();
      property.append(rest);
    }
  }

  // Type
  const type = document.createElement('div');
  type.className = 'openings-type';
  type.textContent = typeText;

  // Apply CTA
  const apply = document.createElement('span');
  apply.className = 'openings-apply';
  apply.textContent = applyAnchor ? (applyAnchor.textContent || 'Apply').trim() : 'Apply';
  const arrow = document.createElement('span');
  arrow.className = 'openings-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  apply.append(arrow);

  // Replace the anchor's children with our composed row.
  a.replaceChildren(title, property, type, apply);
  return a;
}

function applyFilter(block, detail) {
  const wantedType = (detail?.type || 'All').toLowerCase();
  const rows = block.querySelectorAll('.openings-row');
  let visible = 0;
  rows.forEach((row) => {
    const rowType = row.dataset.type || '';
    const match = wantedType === 'all' || rowType === wantedType;
    row.style.display = match ? '' : 'none';
    if (match) visible += 1;
  });

  const counter = block.querySelector('.openings-count');
  if (counter) counter.textContent = `${visible} position${visible === 1 ? '' : 's'}`;
}

export default async function decorate(block) {
  const rows = [...block.children];

  const wrap = document.createElement('div');
  wrap.className = 'openings-container';

  // Header bar showing live count.
  const header = document.createElement('div');
  header.className = 'openings-header';
  const headLeft = document.createElement('div');
  const eyebrow = document.createElement('span');
  eyebrow.className = 'openings-eyebrow';
  const count = document.createElement('span');
  count.className = 'openings-count';
  count.textContent = `${rows.length} position${rows.length === 1 ? '' : 's'}`;
  eyebrow.append('Active openings · ', count);
  headLeft.append(eyebrow);
  header.append(headLeft);
  wrap.append(header);

  const list = document.createElement('div');
  list.className = 'openings-list';

  rows.forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;
    list.append(buildRow(row));
  });

  wrap.append(list);
  block.replaceChildren(wrap);

  document.addEventListener(EVENT_NAME, (e) => applyFilter(block, e.detail));
}
