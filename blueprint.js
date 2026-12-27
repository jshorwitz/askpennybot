let heroApplied = false;
let callPlaying = false;
let huluLocked = true;

document.getElementById('hero-voice-trigger')?.addEventListener('click', () => {
  heroApplied = !heroApplied;
  const label = document.getElementById('hero-voice-label');
  const pill = document.getElementById('hero-pace-pill');
  if (label) {
    label.textContent = heroApplied
      ? 'Done: Xfinity -$30/mo & Hulu blocked'
      : '“Lower Xfinity and block Hulu”';
  }
  if (pill) {
    pill.textContent = heroApplied ? '$519 under pace' : '$470 under pace';
  }
});

document.getElementById('btn-bento-listen')?.addEventListener('click', () => {
  callPlaying = !callPlaying;
  const btn = document.getElementById('btn-bento-listen');
  const meta = document.getElementById('bento-call-meta');
  if (btn) btn.textContent = callPlaying ? '❚❚ 0:14' : '▶ Listen';
  if (meta) {
    meta.textContent = callPlaying
      ? '“Applied $55/mo 12-mo loyalty rate.”'
      : '4m 12s call';
  }
});

document.getElementById('btn-bento-switch')?.addEventListener('click', () => {
  huluLocked = !huluLocked;
  const sw = document.getElementById('btn-bento-switch');
  const lbl = document.getElementById('bento-lock-label');
  const tag = document.getElementById('bento-lock-tag');
  if (sw) sw.setAttribute('aria-checked', String(huluLocked));
  if (lbl) lbl.textContent = huluLocked ? '0 shared bills affected' : 'Tap to block next renewal';
  if (tag) tag.textContent = huluLocked ? 'Safe ✓' : 'Open';
});
