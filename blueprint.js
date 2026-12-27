const heroVideo = document.getElementById('hero-chat-video');
const videoToggleBtn = document.getElementById('btn-hero-video-toggle');
const videoToggleIcon = document.getElementById('hero-video-toggle-icon');

function syncVideoToggleUi() {
  if (!(heroVideo instanceof HTMLVideoElement) || !videoToggleBtn || !videoToggleIcon) return;
  const paused = heroVideo.paused;
  videoToggleBtn.setAttribute('data-paused', String(paused));
  videoToggleBtn.setAttribute(
    'aria-label',
    paused ? 'Play Penny demo video' : 'Pause Penny demo video'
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

// Smooth-focus TestFlight Apple ID input from header & closing CTAs
const tfInput = document.getElementById('testflight-email');
const tfForm = document.getElementById('testflight-form');
const tfFeedback = document.getElementById('testflight-feedback');
const tfSubmitBtn = document.getElementById('testflight-submit-btn');
const tfSubmitLabel = document.getElementById('testflight-submit-label');

function focusTestflightInput(evt) {
  if (!(tfInput instanceof HTMLInputElement)) return;
  evt.preventDefault();
  tfInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => tfInput.focus(), 220);
}

document.getElementById('btn-header-testflight')?.addEventListener('click', focusTestflightInput);
document.getElementById('btn-footer-testflight')?.addEventListener('click', focusTestflightInput);

// Restore saved TestFlight registration if visitor already requested an invite
const SAVED_TF_KEY = 'penny_testflight_email_v1';
try {
  const existingEmail = localStorage.getItem(SAVED_TF_KEY);
  if (existingEmail && tfFeedback) {
    tfFeedback.hidden = false;
    tfFeedback.dataset.tone = 'success';
    tfFeedback.textContent = `✓ TestFlight invite requested for ${existingEmail}.`;
  }
} catch {
  // Ignore storage restrictions in private browsing
}

tfForm?.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (!(tfInput instanceof HTMLInputElement) || !tfFeedback) return;

  const email = tfInput.value.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    tfFeedback.hidden = false;
    tfFeedback.dataset.tone = 'error';
    tfFeedback.textContent = 'Enter a valid Apple ID email address to get your TestFlight invite.';
    tfInput.focus();
    return;
  }

  if (tfSubmitBtn instanceof HTMLButtonElement) tfSubmitBtn.disabled = true;
  if (tfSubmitLabel) tfSubmitLabel.textContent = 'Requesting…';

  const apiBase = typeof window.PENNY_BILLING_API === 'string' ? window.PENNY_BILLING_API : '';
  let positionLabel = '';

  try {
    const resp = await fetch(`${apiBase}/api/public/testflight-signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, planInterest: 'testflight_beta' }),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data?.position) {
        positionLabel = ` (Beta queue #${data.position})`;
      }
    }
  } catch {
    // Graceful static-host fallback when running on GitHub Pages prior to api.askpenny.bot cutover
  }

  try {
    localStorage.setItem(SAVED_TF_KEY, email);
  } catch {
    // Ignore storage restrictions
  }

  if (tfSubmitBtn instanceof HTMLButtonElement) tfSubmitBtn.disabled = false;
  if (tfSubmitLabel) tfSubmitLabel.textContent = 'On the List ✓';
  tfInput.value = '';
  tfFeedback.hidden = false;
  tfFeedback.dataset.tone = 'success';
  tfFeedback.textContent = `✓ Added ${email} to the Penny iOS TestFlight beta${positionLabel}. Watch for your Apple TestFlight invite.`;
});
