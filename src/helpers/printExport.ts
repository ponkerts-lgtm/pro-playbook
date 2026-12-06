import type { CounterPlay, Play, PlaySequence, RosterLabels } from '../types/playbook';
import { PLAYER_IDS } from '../constants/court';

function escapeHtml(text = ''): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function printPlaySheet(params: {
  play: Play;
  counter: CounterPlay | null;
  sequence: PlaySequence;
  rosterLabels: RosterLabels;
  mirrored: boolean;
}): boolean {
  const { play, counter, sequence, rosterLabels, mirrored } = params;
  const win = window.open('', '_blank', 'width=900,height=720');
  if (!win) return false;

  const title = counter ? `${play.playName} — ${counter.name}` : play.playName;
  const subtitle = counter
    ? `${counter.perspective === 'defense' ? 'Defensive Breaker' : 'Offensive Counter'}: ${counter.trigger || ''}`
    : `${play.coach} • ${play.team} • ${play.category}`;

  const rosterSummary = PLAYER_IDS.map(
    (id) => `#${id}${rosterLabels[id] ? ` ${rosterLabels[id]}` : ''}`
  ).join('  |  ');

  const stepsHtml = sequence.steps
    .map(
      (step) => `
      <div class="step-card">
        <div class="step-head">
          <span class="step-badge">${escapeHtml(step.label)}</span>
          <strong>${escapeHtml(step.title)}</strong>
          <span class="ball-tag">BALL #${step.ballHolder}${rosterLabels[step.ballHolder] ? ` (${escapeHtml(rosterLabels[step.ballHolder])})` : ''}</span>
        </div>
        <p>${escapeHtml(step.desc)}</p>
        ${
          step.cues?.length
            ? `<ul>${step.cues.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>`
            : ''
        }
      </div>`
    )
    .join('');

  const countersHtml = (play.counters || [])
    .map((c) => `<li><strong>${escapeHtml(c.label)}</strong> ${escapeHtml(c.text)}</li>`)
    .join('');

  win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)} — Coaching Play Sheet</title>
  <style>
    body { font-family: Inter, system-ui, sans-serif; color: #111316; margin: 28px; line-height: 1.45; }
    h1 { margin: 0 0 4px; font-size: 22px; text-transform: uppercase; letter-spacing: 0.02em; }
    .sub { color: #525866; font-size: 13px; margin-bottom: 14px; }
    .meta { background: #f4f5f7; border: 1px solid #d4d8e0; padding: 10px 12px; font-size: 12px; font-family: monospace; margin-bottom: 16px; }
    .why { margin-bottom: 16px; font-size: 13px; }
    .steps { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 18px; }
    .step-card { border: 1px solid #d4d8e0; padding: 12px; break-inside: avoid; }
    .step-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 13px; }
    .step-badge { background: #111316; color: #fff; padding: 2px 7px; font-size: 11px; font-weight: 700; font-family: monospace; }
    .ball-tag { margin-left: auto; font-size: 11px; color: #c2410c; font-weight: 700; font-family: monospace; }
    p { margin: 4px 0 6px; font-size: 12px; color: #2b303a; }
    ul { margin: 4px 0 0 18px; padding: 0; font-size: 12px; color: #2b303a; }
    li { margin-bottom: 3px; }
    @media print { body { margin: 12mm; } }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}${mirrored ? ' [L↔R]' : ''}</h1>
  <div class="sub">${escapeHtml(subtitle)}</div>
  <div class="meta"><strong>ROSTER:</strong> ${escapeHtml(rosterSummary)}</div>
  <div class="why"><strong>WHY IT WORKS:</strong> ${escapeHtml(sequence.whyItWorks || play.whyItWorks || '')}</div>
  <div class="steps">${stepsHtml}</div>
  ${countersHtml ? `<div><strong>READS &amp; COUNTERS:</strong><ul>${countersHtml}</ul></div>` : ''}
  <script>window.onload = () => window.print();</script>
</body>
</html>`);
  win.document.close();
  return true;
}
