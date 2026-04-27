/**
 * Job filters — careers filter bar.
 *
 * Authoring shape: each row is one filter group.
 *   row N, cell 1 = group label (e.g. "Type", "Property")
 *   row N, cell 2 = comma- or newline-separated chip values; the first chip
 *                   in the first group is treated as "active" by default
 *                   (match the prototype which highlights "All").
 *
 * Behavior: clicking a chip toggles `is-active` within its group and
 * dispatches a `cmc:job-filters:change` CustomEvent on `document` with the
 * current filter state. The `openings` block listens for this event.
 *
 * Simplification (intentional): The prototype shows two filter groups
 * (Type, Property) but doesn't define which job rows match which property —
 * the Property group is rendered as visual chips only (they fire the event
 * but the openings block treats unrecognized facets as "show all"). Type
 * filtering uses the leading token of each opening's `type` cell
 * ("Hourly", "Salaried", "Corporate") which the openings block emits as a
 * data-attribute for matching.
 */
const EVENT_NAME = 'cmc:job-filters:change';

function parseChips(cell) {
  if (!cell) return [];
  // Prefer one-per-line if there are multiple lines, otherwise split on
  // commas. Falls back to the trimmed text as a single chip.
  const raw = (cell.textContent || '').trim();
  if (!raw) return [];
  const lines = raw.split('\n').map((s) => s.trim()).filter(Boolean);
  if (lines.length > 1) return lines;
  return raw.split(',').map((s) => s.trim()).filter(Boolean);
}

function emitChange(block) {
  const groups = [...block.querySelectorAll('.job-filters-group')];
  const detail = {};
  groups.forEach((group) => {
    const key = group.dataset.facet;
    const active = group.querySelector('.job-filters-chip.is-active');
    detail[key] = active ? active.dataset.value : 'All';
  });
  document.dispatchEvent(new CustomEvent(EVENT_NAME, { detail }));
}

export default async function decorate(block) {
  const rows = [...block.children];

  const wrap = document.createElement('div');
  wrap.className = 'job-filters-container';

  rows.forEach((row, idx) => {
    const cells = [...row.children];
    const labelText = (cells[0]?.textContent || '').trim();
    const chips = parseChips(cells[1]);
    if (!labelText && !chips.length) return;

    const group = document.createElement('div');
    group.className = 'job-filters-group';
    group.dataset.facet = labelText.toLowerCase() || `group-${idx}`;

    if (labelText) {
      const label = document.createElement('span');
      label.className = 'job-filters-label';
      label.textContent = labelText;
      group.append(label);
    }

    chips.forEach((value, i) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'job-filters-chip';
      chip.dataset.value = value;
      chip.textContent = value;
      // First chip of the first group is active by default — matches the
      // prototype's "All" highlight on the Type group.
      if (idx === 0 && i === 0) chip.classList.add('is-active');
      chip.addEventListener('click', () => {
        [...group.querySelectorAll('.job-filters-chip')].forEach((c) => {
          c.classList.remove('is-active');
        });
        chip.classList.add('is-active');
        emitChange(block);
      });
      group.append(chip);
    });

    wrap.append(group);
  });

  block.replaceChildren(wrap);

  // Emit initial state so any listening openings block can pick up defaults.
  // Defer to allow other blocks to attach listeners first.
  setTimeout(() => emitChange(block), 0);
}
