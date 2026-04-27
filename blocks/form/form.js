/**
 * form — contact-us form section (form card + side routing panel)
 *
 * Authoring rows (positional):
 *   1. Form heading
 *   2. Form sub-line (instruction)
 *   3. Inquiry-type options (one per line, separated by newlines or "|")
 *   4. Submit button label
 *   5. Side eyebrow text
 *   6. Side heading
 *   7..N. Side routing groups, one row per group:
 *         cell 1 = role label
 *         cell 2 = description
 *         cell 3 = email link
 */
export default async function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const container = document.createElement('div');
  container.className = 'container';

  const grid = document.createElement('div');
  grid.className = 'form-grid';

  // ---- Form card
  const form = document.createElement('form');
  form.className = 'form-card';
  form.addEventListener('submit', (e) => e.preventDefault());

  const headingText = rows[0]?.firstElementChild?.textContent.trim() || 'Send us a typed inquiry.';
  const h2 = document.createElement('h2');
  h2.className = 'h';
  h2.textContent = headingText;
  form.append(h2);

  const subText = rows[1]?.firstElementChild?.textContent.trim();
  if (subText) {
    const sub = document.createElement('p');
    sub.className = 'sub';
    sub.textContent = subText;
    form.append(sub);
  }

  // Inquiry type select
  const optionsCell = rows[2]?.firstElementChild;
  const optionTexts = [];
  if (optionsCell) {
    const raw = optionsCell.innerHTML
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>\s*<p>/gi, '\n')
      .replace(/<[^>]+>/g, '');
    raw.split(/\n|\|/).map((s) => s.trim()).filter(Boolean).forEach((s) => optionTexts.push(s));
  }
  if (optionTexts.length) {
    const field = document.createElement('div');
    field.className = 'field';
    const label = document.createElement('label');
    label.setAttribute('for', 'form-type');
    label.textContent = 'Inquiry type';
    const select = document.createElement('select');
    select.id = 'form-type';
    select.name = 'inquiry-type';
    optionTexts.forEach((opt) => {
      const o = document.createElement('option');
      o.textContent = opt;
      select.append(o);
    });
    field.append(label, select);
    form.append(field);
  }

  const fixedFields = [
    { id: 'form-name', label: 'Your name', type: 'text', placeholder: 'Full name' },
    { id: 'form-company', label: 'Company / role', type: 'text', placeholder: 'e.g., Owner, ABC Hospitality LP' },
    { id: 'form-email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
  ];
  fixedFields.forEach((f) => {
    const field = document.createElement('div');
    field.className = 'field';
    const label = document.createElement('label');
    label.setAttribute('for', f.id);
    label.textContent = f.label;
    const input = document.createElement('input');
    input.id = f.id;
    input.type = f.type;
    input.placeholder = f.placeholder;
    field.append(label, input);
    form.append(field);
  });

  const messageField = document.createElement('div');
  messageField.className = 'field';
  const messageLabel = document.createElement('label');
  messageLabel.setAttribute('for', 'form-message');
  messageLabel.textContent = "What you're working on";
  const textarea = document.createElement('textarea');
  textarea.id = 'form-message';
  textarea.placeholder = "A property, a market, a deal type — be specific. We'll route faster.";
  messageField.append(messageLabel, textarea);
  form.append(messageField);

  const submitText = rows[3]?.firstElementChild?.textContent.trim() || 'Send inquiry';
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = `${submitText}  →`;
  form.append(submit);

  grid.append(form);

  // ---- Side panel
  const aside = document.createElement('aside');
  aside.className = 'side';

  const sideEyebrowText = rows[4]?.firstElementChild?.textContent.trim();
  if (sideEyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = sideEyebrowText;
    aside.append(eyebrow);
  }

  const sideHeadingText = rows[5]?.firstElementChild?.textContent.trim();
  if (sideHeadingText) {
    const sideH3 = document.createElement('h3');
    sideH3.textContent = sideHeadingText;
    aside.append(sideH3);
  }

  const groupRows = rows.slice(6);
  groupRows.forEach((row) => {
    const cells = [...row.children];
    const group = document.createElement('div');
    group.className = 'group';

    const role = cells[0]?.textContent.trim();
    if (role) {
      const r = document.createElement('div');
      r.className = 'role';
      r.textContent = role;
      group.append(r);
    }

    const desc = cells[1]?.textContent.trim();
    if (desc) {
      const p = document.createElement('p');
      p.textContent = desc;
      group.append(p);
    }

    const emailEl = cells[2]?.querySelector('a');
    if (emailEl) {
      group.append(emailEl.cloneNode(true));
    }

    aside.append(group);
  });

  grid.append(aside);

  container.append(grid);
  block.replaceChildren(container);
}
