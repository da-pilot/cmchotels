/* filters — portfolio.html filter chip bar
 *
 * Authoring shape (one row per filter group, two cells):
 *   row N: group-label | comma-separated chip values
 *
 * Example:
 *   Category | All, Limited-service, Extended-stay, Full-service
 *   Flag     | Marriott, Hilton, IHG, Westin
 *
 * The first chip in the first group becomes .active by default.
 * Chips are visual-only at the prototype stage; this block toggles .active
 * on click and dispatches a `cmc:filter-change` CustomEvent (detail: {group, value}).
 */
export default async function decorate(block) {
  const rows = [...block.children];
  const inner = document.createElement('div');
  inner.className = 'filters-inner';

  rows.forEach((row, rIdx) => {
    const cells = [...row.children];
    if (cells.length < 2) return;

    const group = document.createElement('div');
    group.className = 'group';
    const groupName = cells[0].textContent.trim();

    const labelEl = document.createElement('span');
    labelEl.className = 'group-label';
    labelEl.textContent = groupName;
    group.append(labelEl);

    const values = cells[1].textContent
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    values.forEach((v, cIdx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      if (rIdx === 0 && cIdx === 0) chip.classList.add('active');
      chip.textContent = v;
      chip.dataset.group = groupName;
      chip.dataset.value = v;
      chip.addEventListener('click', () => {
        [...group.querySelectorAll('.chip')].forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        block.dispatchEvent(new CustomEvent('cmc:filter-change', {
          detail: { group: groupName, value: v },
          bubbles: true,
        }));
      });
      group.append(chip);
    });

    inner.append(group);
  });

  block.replaceChildren(inner);
}
