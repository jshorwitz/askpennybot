let callPlaying = false;
let huluLocked = true;

const heroVideo = document.getElementById('hero-chat-video');
const videoToggleBtn = document.getElementById('btn-hero-video-toggle');
const videoToggleIcon = document.getElementById('hero-video-toggle-icon');

function syncVideoToggleUi() {
  if (!(heroVideo instanceof HTMLVideoElement) || !videoToggleBtn || !videoToggleIcon) return;
  const paused = heroVideo.paused;
  videoToggleBtn.setAttribute('data-paused', String(paused));
  videoToggleBtn.setAttribute(
    'aria-label',
    paused ? 'Play Penny chat video' : 'Pause Penny chat video'
  );
  videoToggleIcon.textContent = paused ? '▶' : '❚❚';
}

if (heroVideo instanceof HTMLVideoElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.pause();
  }
  heroVideo.addEventListener('play', syncVideoToggleUi);
  heroVideo.addEventListener('pause', syncVideoToggleUi);

  const togglePlayback = () => {
    if (heroVideo.paused) {
      void heroVideo.play();
    } else {
      heroVideo.pause();
    }
  };

  heroVideo.addEventListener('click', togglePlayback);
  videoToggleBtn?.addEventListener('click', togglePlayback);
}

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
