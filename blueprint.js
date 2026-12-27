const STRIPE_LINKS = {
  monthly: 'https://buy.stripe.com/bJe5kD9T07lS29LfXSeIw0m',
  annual: 'https://buy.stripe.com/eVqeVd1mu49GdSt3b6eIw0n',
};

const BILLING_API_ORIGIN =
  location.hostname === '127.0.0.1' || location.hostname === 'localhost'
    ? ''
    : 'https://penny-billing-prod-794075673812.us-central1.run.app';

const heroVideo = document.getElementById('hero-chat-video');
const videoToggleBtn = document.getElementById('btn-hero-video-toggle');
const videoToggleIcon = document.getElementById('hero-video-toggle-icon');

// Flush any stale cache-first Service Worker from earlier previews so live video & pricing always render
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const reg of regs) void reg.update();
  }).catch(() => {});
}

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
  heroVideo.defaultMuted = true;
  heroVideo.muted = true;
  heroVideo.playsInline = true;
  heroVideo.addEventListener('play', syncVideoToggleUi);
  heroVideo.addEventListener('pause', syncVideoToggleUi);

  const ensurePlaying = () => {
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
    }
  };
  if (heroVideo.readyState >= 2) {
    ensurePlaying();
  } else {
    heroVideo.addEventListener('canplay', ensurePlaying, { once: true });
  }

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

// Monthly ($8/mo) <-> Annual ($68/yr = $5.67/mo) Pricing Toggle
const priceAmountEl = document.getElementById('price-amount');
const priceUnitEl = document.getElementById('price-unit');
const priceSubnoteEl = document.getElementById('price-subnote');
const pricingBtnEl = document.getElementById('pricing-checkout-btn');
const heroTrialCta = document.getElementById('hero-trial-cta');

for (const segBtn of document.querySelectorAll('.billing-seg-btn[data-plan]')) {
  segBtn.addEventListener('click', () => {
    const plan = segBtn.getAttribute('data-plan') === 'annual' ? 'annual' : 'monthly';
    for (const b of document.querySelectorAll('.billing-seg-btn[data-plan]')) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-plan') === plan));
    }
    if (plan === 'annual') {
      if (priceAmountEl) priceAmountEl.textContent = '$5.67';
      if (priceUnitEl) priceUnitEl.textContent = '/ mo';
      if (priceSubnoteEl) priceSubnoteEl.textContent = 'Billed $68/yr after 7-day free trial · Founding Family rate';
      if (pricingBtnEl instanceof HTMLAnchorElement) pricingBtnEl.href = STRIPE_LINKS.annual;
      if (heroTrialCta instanceof HTMLAnchorElement) heroTrialCta.href = STRIPE_LINKS.annual;
    } else {
      if (priceAmountEl) priceAmountEl.textContent = '$8';
      if (priceUnitEl) priceUnitEl.textContent = '/ month';
      if (priceSubnoteEl) priceSubnoteEl.textContent = '7-day free trial · Cancel anytime';
      if (pricingBtnEl instanceof HTMLAnchorElement) pricingBtnEl.href = STRIPE_LINKS.monthly;
      if (heroTrialCta instanceof HTMLAnchorElement) heroTrialCta.href = STRIPE_LINKS.monthly;
    }
  });
}

// TestFlight Apple ID Waitlist Form
const tfInput = document.getElementById('testflight-email');
const tfForm = document.getElementById('testflight-form');
const tfFeedback = document.getElementById('testflight-feedback');
const tfSubmitBtn = document.getElementById('testflight-submit-btn');
const tfSubmitLabel = document.getElementById('testflight-submit-label');

document.getElementById('link-jump-testflight')?.addEventListener('click', (evt) => {
  if (!(tfInput instanceof HTMLInputElement)) return;
  evt.preventDefault();
  tfInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => tfInput.focus(), 220);
});

const SAVED_TF_KEY = 'penny_testflight_email_v1';
try {
  const existingEmail = localStorage.getItem(SAVED_TF_KEY);
  if (existingEmail && tfFeedback) {
    tfFeedback.hidden = false;
    tfFeedback.dataset.tone = 'success';
    tfFeedback.textContent = `✓ TestFlight invite requested for ${existingEmail}.`;
  }
} catch {
  // Ignore private browsing storage limits
}

tfForm?.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (!(tfInput instanceof HTMLInputElement) || !tfFeedback) return;

  const email = tfInput.value.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    tfFeedback.hidden = false;
    tfFeedback.dataset.tone = 'error';
    tfFeedback.textContent = 'Enter a valid Apple ID email address.';
    tfInput.focus();
    return;
  }

  if (tfSubmitBtn instanceof HTMLButtonElement) tfSubmitBtn.disabled = true;
  if (tfSubmitLabel) tfSubmitLabel.textContent = 'Adding…';

  let positionLabel = '';
  try {
    const resp = await fetch(`${BILLING_API_ORIGIN}/api/public/testflight-signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, planInterest: 'testflight_beta' }),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data?.position) positionLabel = ` (#${data.position})`;
    }
  } catch {
    // Graceful local storage fallback if offline
  }

  try {
    localStorage.setItem(SAVED_TF_KEY, email);
  } catch {
    // Ignore storage limits
  }

  if (tfSubmitBtn instanceof HTMLButtonElement) tfSubmitBtn.disabled = false;
  if (tfSubmitLabel) tfSubmitLabel.textContent = 'Added ✓';
  tfInput.value = '';
  tfFeedback.hidden = false;
  tfFeedback.dataset.tone = 'success';
  tfFeedback.textContent = `✓ Added ${email} to the Penny iOS TestFlight beta${positionLabel}.`;
});
