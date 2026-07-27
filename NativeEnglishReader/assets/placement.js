/**
 * Self-rating placement form — reusable across lessons.
 */
function submitPlacement(e, formId, summaryId, copyId) {
  e.preventDefault();
  const form = document.getElementById(formId);
  const levels = ['A', 'B', 'C', 'D', 'E', 'F'];
  const labels = {
    1: 'Easy — I read it at full speed',
    2: 'Mostly clear — a few unknown words',
    3: 'Slow — I understand but need effort',
    4: 'Hard — I miss the main point',
    5: 'Stopped — I cannot follow this'
  };
  const summary = document.getElementById(summaryId);

  const missing = levels.filter((lv) => !form.querySelector(`input[name="level-${lv}"]:checked`));
  if (missing.length) {
    summary.className = 'summary-panel visible';
    summary.innerHTML =
      '<h2>Not finished yet</h2><p>Rate every passage before submitting — missing: Level ' +
      missing.join(', Level ') +
      '.</p>';
    return false;
  }

  const ratings = levels.map((lv) => ({
    level: lv,
    val: Number(form.querySelector(`input[name="level-${lv}"]:checked`).value)
  }));

  const rows = ratings.map(({ level, val }) => `Level ${level}: ${labels[val]} (${val}/5)`);

  let ceiling = null;
  for (const { level, val } of ratings) {
    if (val <= 2) ceiling = level;
    else break;
  }

  const firstSlow = ratings.find((r) => r.val === 3);
  const firstHard = ratings.find((r) => r.val >= 4);

  let ceilingLine;
  if (ceiling) {
    ceilingLine = `Comfort ceiling: Level ${ceiling} (last level rated Easy or Mostly clear)`;
  } else if (firstSlow) {
    ceilingLine = `Comfort ceiling: none — Slow starts at Level ${firstSlow.level}`;
  } else {
    ceilingLine = 'Comfort ceiling: none — all levels rated Hard or Stopped';
  }

  const report = [
    'Placement self-report (NativeEnglishReader)',
    ...rows,
    '',
    ceilingLine,
    firstHard ? `Hard starts at: Level ${firstHard.level}` : '',
    'Paste this into chat with your teacher.'
  ]
    .filter(Boolean)
    .join('\n');

  summary.className = 'summary-panel visible';
  summary.innerHTML =
    '<h2>Your placement snapshot</h2>' +
    '<p>' +
    ceilingLine +
    (firstHard ? '. <strong>Hard starts at Level ' + firstHard.level + '.</strong>' : '') +
    '</p>' +
    '<div class="copy-box" id="' +
    copyId +
    '"></div>' +
    '<p>Copy the box above and paste it in chat. Add one sentence: <em>what blocked you</em> (vocabulary, context, concentration, speed).</p>';

  document.getElementById(copyId).textContent = report;
  return false;
}
