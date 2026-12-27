const PENNY_PATH =
  'M22.3 85.46a45 45 0 1 1 27.7 9.54l0-10a35 35 0 1 0-21.55-7.42z m9.5 3.04l0-48a21.7 21.7 0 1 1 21.7 21.7l-0.5 0a5.2 5.2 0 0 1 0-10.4l0.5 0a11.3 11.3 0 1 0-11.3-11.3l0 48a5.2 5.2 0 0 1-10.4 0z';

function pennyOrbSvg(px = 14, color = '#ffffff') {
  return `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><path fill="${color}" d="${PENNY_PATH}"/></svg>`;
}

const CAPTIONS = {
  home: 'Tap the center Penny button to have Penny call Xfinity, block unused Hulu on Amex, or sync PlayMetrics & GameChanger with zero email access.',
  talk: 'Every opt-in phone negotiation or card block includes a full receipt, audio recording playback, and one-tap Undo.',
  connect: 'Connect Quicken Simplifi, Monarch, YNAB, Copilot, and PlayMetrics / GameChanger / TeamSnap / ParentSquare without granting inbox access.',
  budget: 'Multi-segment monthly and quarterly donut summary above scannable category progress bars.',
  bills: 'Have Penny call on your behalf to cancel or negotiate a lower rate, or block future charges on Amex in one tap.',
};

let huluBlocked = false;
let xfinityCalled = false;
let activeHeroScreen = 'home';

function renderConnectBody(compact = false) {
  return `
    <div class="ios-row-between" style="padding:0 2px;">
      <span style="font-size:0.7rem; font-weight:600; color:var(--ios-ink-secondary);">Step 1 of 2</span>
      <a href="./app.html" style="font-size:0.72rem; font-weight:600; color:var(--ios-brand); text-decoration:none;">Demo mode</a>
    </div>
    <div style="padding:2px 2px 0;">
      <div style="display:flex; align-items:center; gap:8px; margin-bottom:5px;">
        <span class="penny-squircle" style="width:28px; height:28px; border-radius:8px;">${pennyOrbSvg(18)}</span>
        <strong style="font-size:0.95rem;">Penny</strong>
      </div>
      <div style="font-size:${compact ? '1.06rem' : '1.24rem'}; font-weight:700; letter-spacing:-0.03em; line-height:1.15;">Meet your private family CFO.</div>
      <div style="font-size:0.73rem; color:var(--ios-ink-secondary); margin-top:3px;">Connect your finance app in one tap. Voice and AI run privately on your device.</div>
    </div>

    <div class="ios-card" style="padding:9px 12px;">
      <div class="ios-kicker" style="margin-bottom:5px;">On-Device Engine &middot; Zero Cloud Logs</div>
      <div class="ios-list-row" style="padding:6px 0;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="ios-icon-box" style="width:26px; height:26px; background:#111827; color:#fff;">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 12.76c-.02-2.16 1.76-3.2 1.84-3.25-1-1.47-2.56-1.67-3.12-1.7-1.33-.13-2.6.78-3.27.78-.67 0-1.71-.76-2.81-.74-1.45.02-2.79.84-3.53 2.14-1.51 2.61-.39 6.48 1.08 8.6.72 1.04 1.57 2.2 2.7 2.16 1.08-.04 1.5-.7 2.8-.7 1.31 0 1.68.7 2.82.68 1.17-.02 1.9-1.06 2.61-2.1.82-1.2 1.16-2.36 1.18-2.42-.03-.01-2.28-.87-2.3-3.45zM14.2 6.4c.6-.72 1-1.73.89-2.73-.86.04-1.91.57-2.52 1.3-.55.64-1.04 1.66-.91 2.64.96.08 1.94-.49 2.54-1.21z"/></svg>
          </span>
          <div>
            <div style="font-weight:700; font-size:0.76rem;">Apple Silicon Intelligence</div>
            <div style="font-size:0.66rem; color:var(--ios-ink-secondary);">Native on-device reasoning</div>
          </div>
        </div>
        <span class="ios-pill ios-pill-green">&#10003; Ready</span>
      </div>
      <div class="ios-list-row" style="padding:6px 0 2px;">
        <div style="display:flex; align-items:center; gap:8px;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/hex.png" alt="Hex Local Voice" />
          <div>
            <div style="font-weight:700; font-size:0.76rem;">Hex Local Voice</div>
            <div style="font-size:0.66rem; color:var(--ios-ink-secondary);">Private speech &middot; Audio stays local</div>
          </div>
        </div>
        <span class="ios-pill ios-pill-green">&#10003; Ready</span>
      </div>
    </div>

    <div class="ios-card ios-card-tinted" style="padding:10px 12px;">
      <div class="ios-row-between" style="margin-bottom:6px;">
        <span class="ios-pill ios-pill-green">RECOMMENDED &middot; 1-CLICK MCP</span>
        <span style="font-size:0.67rem; color:var(--ios-ink-secondary);">Official OAuth</span>
      </div>
      <div class="ios-row-between">
        <div style="display:flex; align-items:center; gap:9px;">
          <img class="brand-logo-img" src="./brand-logos/quicken-simplifi.png" alt="Quicken Simplifi" />
          <div>
            <div style="font-weight:700; font-size:0.83rem;">Quicken Simplifi</div>
            <div style="font-size:0.68rem; color:var(--ios-ink-secondary);">Balances, bills &amp; spending</div>
          </div>
        </div>
        <a href="./app.html?mcp=quicken" class="ios-pill" style="background:var(--ios-brand); color:#fff; text-decoration:none; padding:6px 12px;">Connect</a>
      </div>
    </div>

    <div class="ios-card" style="padding:9px 11px;">
      <div class="ios-row-between" style="margin-bottom:6px;">
        <span class="ios-kicker">Kids' Sports &amp; School</span>
        <span class="ios-pill ios-pill-green" style="font-size:0.61rem;">No email needed</span>
      </div>
      <div class="sports-grid-4">
        <div class="sports-tile"><img class="brand-logo-img brand-logo-sm" src="./brand-logos/playmetrics.png" alt="PlayMetrics" /><span>PlayMetrics</span></div>
        <div class="sports-tile"><img class="brand-logo-img brand-logo-sm" src="./brand-logos/gamechanger.png" alt="GameChanger" /><span>GameChg</span></div>
        <div class="sports-tile"><img class="brand-logo-img brand-logo-sm" src="./brand-logos/teamsnap.png" alt="TeamSnap" /><span>TeamSnap</span></div>
        <div class="sports-tile"><img class="brand-logo-img brand-logo-sm" src="./brand-logos/parentsquare.png" alt="ParentSquare" /><span>ParentSq</span></div>
      </div>
    </div>
  `;
}

function renderHomeBody() {
  const savedExtra = (huluBlocked ? 19 : 0) + (xfinityCalled ? 30 : 0);
  return `
    <div class="ios-row-between">
      <span class="ios-family-chip">
        <span class="ios-family-dot">${pennyOrbSvg(13)}</span>
        <span>Parker Family</span>
      </span>
      <span class="ios-avatars">
        <span class="ios-avatar" style="background:var(--ios-brand);">S</span>
        <span class="ios-avatar" style="background:var(--ios-blue);">M</span>
      </span>
    </div>

    <div class="ios-card ios-card-tinted">
      <div class="ios-row-between" style="margin-bottom:6px;">
        <div style="display:flex; align-items:center; gap:6px; font-weight:700; font-size:0.8rem;">
          <span class="ios-family-dot" style="width:20px; height:20px;">${pennyOrbSvg(13)}</span>
          <span>Penny &middot; Evening check-in</span>
        </div>
        <span class="ios-pill ios-pill-green">&bull; Ready to talk</span>
      </div>
      <div style="font-size:0.8rem; line-height:1.38; margin-bottom:8px;">
        ${
          xfinityCalled
            ? "Penny called Xfinity and locked in -$30/mo ($55/mo). Want me to block unused Hulu ($18.99) next?"
            : "You're $470 under December pace. Want me to call Xfinity to lower your $85 bill or block unused Hulu?"
        }
      </div>
      <div class="ios-voice-input" data-action="goto-talk" style="cursor:pointer;">
        <span>Ask or tell Penny to update...</span>
        <span class="ios-voice-orb">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="10" x2="4" y2="14"/><line x1="9" y1="6" x2="9" y2="18"/><line x1="14" y1="8" x2="14" y2="16"/><line x1="19" y1="10" x2="19" y2="14"/></svg>
        </span>
      </div>
      <div class="ios-action-chips">
        <button type="button" class="ios-chip-btn" data-action="call-xfinity">
          ${xfinityCalled ? '&#10003; Xfinity Saved -$30/mo' : 'Call Xfinity (-$30/mo)'}
        </button>
        <button type="button" class="ios-chip-btn" data-action="toggle-hulu">
          ${huluBlocked ? '&#10003; Hulu Blocked ($18.99)' : 'Block Hulu ($18.99)'}
        </button>
      </div>
    </div>

    <div class="ios-card">
      <div class="ios-row-between">
        <div>
          <span style="font-size:1.35rem; font-weight:700; letter-spacing:-0.03em;">$6,420</span>
          <span style="font-size:0.78rem; color:var(--ios-ink-secondary);"> spent in Dec</span>
        </div>
        <span class="ios-pill ios-pill-green">&bull; $${470 + savedExtra} under</span>
      </div>
      <div style="font-size:0.7rem; color:var(--ios-ink-secondary); margin-bottom:6px;">$6,890 at this point last month</div>
      <svg viewBox="0 0 280 76" width="100%" height="70" aria-label="December spending pace curve">
        <defs>
          <linearGradient id="paceFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#196b52" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#196b52" stop-opacity="0.0" />
          </linearGradient>
        </defs>
        <line x1="8" y1="62" x2="270" y2="18" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 4" />
        <path d="M 8 62 L 60 55 L 118 47 L 172 40 L 214 33 L 214 66 L 8 66 Z" fill="url(#paceFill)" />
        <path d="M 8 62 L 60 55 L 118 47 L 172 40 L 214 33" fill="none" stroke="#196b52" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="214" cy="33" r="4.5" fill="#196b52" stroke="#ffffff" stroke-width="2" />
        <text x="218" y="15" font-size="9.5" fill="#8e99a8">$8,500 cap</text>
      </svg>
      <div class="ios-row-between" style="font-size:0.66rem; color:var(--ios-ink-tertiary);">
        <span>Dec 1</span>
        <span>Dec 15</span>
        <span>Dec 31</span>
      </div>
    </div>

    <div class="ios-row-between" style="padding:0 2px;">
      <span class="ios-kicker">Needs a Quick Look</span>
      <span style="font-size:0.72rem; font-weight:600; color:var(--ios-brand);">Mark all reviewed</span>
    </div>

    <div class="ios-card" style="padding:8px 12px;">
      <div class="ios-list-row">
        <div style="display:flex; align-items:center; gap:9px;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/costco.png" alt="Costco" />
          <div>
            <div style="font-weight:700; font-size:0.8rem;">Costco Wholesale</div>
            <div style="font-size:0.68rem; color:var(--ios-ink-secondary);">Yesterday &middot; Groceries</div>
          </div>
        </div>
        <strong style="font-size:0.82rem;">$214.80</strong>
      </div>
      <div class="ios-list-row">
        <div style="display:flex; align-items:center; gap:9px;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/playmetrics.png" alt="PlayMetrics" />
          <div>
            <div style="font-weight:700; font-size:0.8rem;">Youth Club Soccer</div>
            <div style="font-size:0.68rem; color:var(--ios-ink-secondary);">PlayMetrics &middot; Kids &middot; Dec 15</div>
          </div>
        </div>
        <strong style="font-size:0.82rem;">$145.00</strong>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <div class="ios-card" style="padding:10px 11px;">
        <div class="ios-row-between">
          <span class="ios-kicker" style="color:var(--ios-amber);">In 2 Days</span>
          <strong style="font-size:0.8rem;">$184</strong>
        </div>
        <div style="display:flex; align-items:center; gap:6px; margin-top:4px;">
          <img class="brand-logo-img" style="width:20px; height:20px; border-radius:5px;" src="./brand-logos/pge.png" alt="PGE" />
          <span style="font-weight:700; font-size:0.78rem;">PGE Electric</span>
        </div>
      </div>
      <div class="ios-card" style="padding:10px 11px;">
        <div class="ios-row-between">
          <span class="ios-kicker">Cushion</span>
          <strong style="font-size:0.76rem; color:var(--ios-brand);">96%</strong>
        </div>
        <div style="font-weight:700; font-size:0.78rem; margin-top:4px;">$38,450 / $40k</div>
      </div>
    </div>
  `;
}

function renderTalkBody(compact = false) {
  return `
    <div class="ios-row-between">
      <strong style="font-size:${compact ? '1.05rem' : '1.22rem'}; letter-spacing:-0.02em;">Ask Penny</strong>
      <span class="ios-pill ios-pill-green">Private on iPhone</span>
    </div>

    <div class="ios-card" style="padding:9px 12px;">
      <div class="ios-row-between">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="ios-voice-orb" style="width:26px; height:26px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="10" x2="4" y2="14"/><line x1="9" y1="6" x2="9" y2="18"/><line x1="14" y1="8" x2="14" y2="16"/><line x1="19" y1="10" x2="19" y2="14"/></svg>
          </span>
          <div>
            <div style="font-weight:700; font-size:0.77rem;">Voice update &middot; 3 actions</div>
            <div style="font-size:0.67rem; color:var(--ios-ink-secondary);">Transcribed locally via Hex</div>
          </div>
        </div>
        <span style="font-size:0.72rem; font-weight:600; color:var(--ios-brand);">Replay</span>
      </div>
    </div>

    <div class="ios-chat-bubble-user">
      "Call Xfinity to lower our bill, block Hulu, and sync kids' PlayMetrics + GameChanger schedules."
    </div>

    <div class="ios-card">
      <div class="ios-row-between" style="margin-bottom:8px;">
        <div style="display:flex; align-items:center; gap:6px;">
          <span class="ios-family-dot" style="width:18px; height:18px; background:var(--ios-brand-soft);">${pennyOrbSvg(12, '#196b52')}</span>
          <strong style="font-size:0.82rem;">Done: 3 updates applied</strong>
        </div>
        <span style="font-size:0.68rem; color:var(--ios-ink-tertiary);">Just now</span>
      </div>
      <div class="ios-list-row">
        <div style="display:flex; align-items:center; gap:8px;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/xfinity.png" alt="Xfinity" />
          <div>
            <div style="font-weight:700; font-size:0.78rem;">Called Xfinity &middot; Saved $30/mo</div>
            <div style="font-size:0.67rem; color:var(--ios-ink-secondary);">4m 12s &middot; $85 &rarr; $55/mo (12 mo)</div>
          </div>
        </div>
        <a href="./app.html?tab=penny" class="ios-pill ios-pill-green" style="text-decoration:none;">&#9654; Listen</a>
      </div>
      <div class="ios-list-row">
        <div style="display:flex; align-items:center; gap:8px;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/hulu.png" alt="Hulu" />
          <div>
            <div style="font-weight:700; font-size:0.78rem;">Blocked Hulu ($18.99/mo)</div>
            <div style="font-size:0.67rem; color:var(--ios-ink-secondary);">Amex ...4018 &middot; Saves $228/yr</div>
          </div>
        </div>
        <span class="ios-pill" style="background:#f3f5f8;">Undo</span>
      </div>
      <div class="ios-list-row">
        <div style="display:flex; align-items:center; gap:8px;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/playmetrics.png" alt="PlayMetrics" />
          <div>
            <div style="font-weight:700; font-size:0.78rem;">Synced kids' sports schedules</div>
            <div style="font-size:0.67rem; color:var(--ios-ink-secondary);">PlayMetrics &amp; GameChanger &middot; No email</div>
          </div>
        </div>
        <span class="ios-pill" style="background:#f3f5f8;">View</span>
      </div>
      <div class="ios-row-between" style="margin-top:8px; padding:7px 10px; border-radius:10px; background:var(--ios-brand-soft); font-size:0.75rem; font-weight:700; color:var(--ios-brand);">
        <span>Annual savings +$588/yr</span>
        <span>Cushion $42,540</span>
      </div>
    </div>

    ${
      compact
        ? ''
        : `<div class="ios-card" style="background:var(--ios-amber-soft); border-color:#f3d6a4; padding:10px 12px;">
      <div class="ios-row-between">
        <div style="display:flex; align-items:center; gap:8px; font-size:0.74rem; color:#8a5107;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/rei.png" alt="REI" />
          <span><strong>REI Youth Cleats ($68)</strong> return closes Thu. Remind you Thu 9am?</span>
        </div>
        <a href="./app.html?tab=family" class="ios-pill" style="background:#fff; color:#8a5107; text-decoration:none;">Yes</a>
      </div>
    </div>`
    }
  `;
}

function renderBudgetBody() {
  const rows = [
    ['Home & Utilities', '$2,950', '$3,200', 92, '#196b52'],
    ['Groceries', '$1,140', '$1,500', 76, '#2a72d6'],
    ['Kids & School', '$685', '$950', 72, '#1791a6'],
    ['Dining Out', '$520', '$500', 100, '#d63b48'],
    ['Cars & Gas', '$615', '$850', 72, '#c97a12'],
    ['Subscriptions', '$188', '$250', 75, '#7c5cff'],
  ];
  return `
    <div class="ios-row-between">
      <strong style="font-size:1.25rem; letter-spacing:-0.02em;">Budget</strong>
      <span class="ios-pill" style="background:#e9eef3; color:var(--ios-ink);">Monthly &middot; Dec 2026</span>
    </div>

    <div class="ios-card">
      <div class="ios-row-between" style="justify-content:space-around; text-align:center;">
        <div>
          <div style="font-size:1.18rem; font-weight:700;">$6,420</div>
          <div style="font-size:0.68rem; color:var(--ios-ink-secondary);">spent in Dec</div>
        </div>
        <svg width="88" height="88" viewBox="0 0 100 100" aria-label="76 percent budget used">
          <circle cx="50" cy="50" r="38" fill="none" stroke="#e9eef3" stroke-width="12" />
          <g transform="rotate(-90 50 50)">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#196b52" stroke-width="12" stroke-dasharray="110 239" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#2a72d6" stroke-width="12" stroke-dasharray="42 239" stroke-dashoffset="-112" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#d63b48" stroke-width="12" stroke-dasharray="28 239" stroke-dashoffset="-156" />
          </g>
          <text x="50" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="#111827">76%</text>
          <text x="50" y="62" text-anchor="middle" font-size="9.5" fill="#8e99a8">used</text>
        </svg>
        <div>
          <div style="font-size:1.18rem; font-weight:700;">$8,500</div>
          <div style="font-size:0.68rem; color:var(--ios-ink-secondary);">total budget</div>
        </div>
      </div>
    </div>

    <div class="ios-card">
      <div class="ios-row-between ios-kicker" style="margin-bottom:6px;">
        <span>Category</span>
        <span>Spent / Budget</span>
      </div>
      ${rows
        .map(
          ([name, spent, cap, pct, color]) => `
        <div class="ios-list-row">
          <span style="font-weight:600; font-size:0.79rem;">${name}</span>
          <div style="display:flex; align-items:center; gap:8px;">
            <strong style="font-size:0.78rem; color:${pct >= 100 ? 'var(--ios-coral)' : 'var(--ios-ink)'};">${spent}</strong>
            <div class="ios-progress-track">
              <div class="ios-progress-fill" style="width:${pct}%; background:${color};"></div>
            </div>
            <span style="font-size:0.72rem; color:var(--ios-ink-secondary); min-width:42px; text-align:right;">${cap}</span>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}

function renderBillsBody() {
  return `
    <div class="ios-row-between">
      <strong style="font-size:1.18rem; letter-spacing:-0.02em;">Cancel &amp; Call Sheet</strong>
      <span class="ios-pill ios-pill-amber">+$4/mo creep</span>
    </div>

    <div class="ios-card" style="text-align:center;">
      <img class="brand-logo-img brand-logo-lg" src="./brand-logos/hulu.png" alt="Hulu" style="margin-bottom:4px;" />
      <div class="ios-kicker">Monthly Subscription</div>
      <div style="font-size:1.16rem; font-weight:700; margin:2px 0;">Hulu (No Ads)</div>
      <div style="font-size:0.73rem; color:var(--ios-ink-secondary);">
        $18.99 every 12th on Family Amex &middot; Unused 48 days
      </div>
      <svg viewBox="0 0 260 62" width="100%" height="58" style="margin-top:6px;" aria-label="Price crept from 14.99 to 18.99">
        <line x1="24" y1="44" x2="84" y2="44" stroke="#d63b48" stroke-width="2.2" />
        <line x1="84" y1="44" x2="144" y2="30" stroke="#d63b48" stroke-width="2.2" />
        <line x1="144" y1="30" x2="204" y2="22" stroke="#d63b48" stroke-width="2.2" />
        <line x1="204" y1="22" x2="242" y2="22" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 4" />
        <circle cx="24" cy="44" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <circle cx="84" cy="44" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <circle cx="144" cy="30" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <circle cx="204" cy="22" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <text x="14" y="35" font-size="9.5" fill="#5b6573">$14.99</text>
        <text x="188" y="14" font-size="9.5" font-weight="700" fill="#d63b48">$18.99</text>
      </svg>
    </div>

    <div class="ios-card">
      <div style="display:flex; gap:9px; align-items:flex-start; padding-bottom:9px; border-bottom:1px solid #eef2f6;">
        <span class="ios-icon-box" style="background:var(--ios-brand-soft); color:var(--ios-brand);">&#10003;</span>
        <div>
          <div style="font-weight:700; font-size:0.81rem;">Safe to cancel or block</div>
          <div style="font-size:0.71rem; color:var(--ios-ink-secondary); line-height:1.35;">
            No utilities, insurance, or school bills share this charge.
          </div>
        </div>
      </div>
      <div class="ios-row-between" style="padding-top:9px;">
        <div>
          <div style="font-weight:700; font-size:0.79rem;">Block future charges on Amex</div>
          <div style="font-size:0.68rem; color:var(--ios-ink-secondary);">Auto-decline renewals</div>
        </div>
        <button
          type="button"
          class="ios-switch"
          role="switch"
          data-action="toggle-hulu"
          aria-checked="${String(huluBlocked)}"
          aria-label="Block future charges on Amex"
        ></button>
      </div>
    </div>

    <a href="./app.html?tab=bills&call=hulu" class="ios-primary-capsule" style="text-decoration:none; font-size:0.83rem; padding:11px 16px;">
      Have Penny Call to Cancel
    </a>
    <div style="text-align:center; font-size:0.67rem; color:var(--ios-ink-secondary);">
      Penny dials, waits on hold &amp; confirms with you before finishing
    </div>
  `;
}

function renderShowcase() {
  const heroEl = document.getElementById('hero-phone-body');
  const leftEl = document.getElementById('side-left-body');
  const rightEl = document.getElementById('side-right-body');
  const capEl = document.getElementById('stage-caption');

  if (leftEl) leftEl.innerHTML = renderConnectBody(true);
  if (rightEl) rightEl.innerHTML = renderTalkBody(true);
  if (capEl) capEl.textContent = CAPTIONS[activeHeroScreen] || CAPTIONS.home;

  if (heroEl) {
    if (activeHeroScreen === 'talk') heroEl.innerHTML = renderTalkBody(false);
    else if (activeHeroScreen === 'connect') heroEl.innerHTML = renderConnectBody(false);
    else if (activeHeroScreen === 'budget') heroEl.innerHTML = renderBudgetBody();
    else if (activeHeroScreen === 'bills') heroEl.innerHTML = renderBillsBody();
    else heroEl.innerHTML = renderHomeBody();
  }

  for (const t of document.querySelectorAll('.switch-tab')) {
    t.setAttribute('aria-selected', String(t.getAttribute('data-screen') === activeHeroScreen));
  }
  for (const d of document.querySelectorAll('.ios-dock-btn')) {
    d.setAttribute('aria-selected', String(d.getAttribute('data-dock') === activeHeroScreen));
  }
}

document.addEventListener('click', (e) => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;

  const switchTab = target.closest('.switch-tab');
  if (switchTab) {
    activeHeroScreen = switchTab.getAttribute('data-screen') || 'home';
    renderShowcase();
    return;
  }

  const dockBtn = target.closest('[data-dock]');
  if (dockBtn) {
    activeHeroScreen = dockBtn.getAttribute('data-dock') || 'home';
    renderShowcase();
    return;
  }

  const sideJump = target.closest('[data-jump]');
  if (sideJump && !target.closest('a')) {
    activeHeroScreen = sideJump.getAttribute('data-jump') || 'home';
    renderShowcase();
    return;
  }

  const act = target.closest('[data-action]')?.getAttribute('data-action');
  if (act === 'toggle-hulu') {
    huluBlocked = !huluBlocked;
    renderShowcase();
  } else if (act === 'call-xfinity') {
    xfinityCalled = true;
    activeHeroScreen = 'talk';
    renderShowcase();
  } else if (act === 'goto-talk') {
    activeHeroScreen = 'talk';
    renderShowcase();
  }
});

renderShowcase();
