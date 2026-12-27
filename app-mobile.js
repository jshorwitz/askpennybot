const PENNY_PATH =
  'M22.3 85.46a45 45 0 1 1 27.7 9.54l0-10a35 35 0 1 0-21.55-7.42z m9.5 3.04l0-48a21.7 21.7 0 1 1 21.7 21.7l-0.5 0a5.2 5.2 0 0 1 0-10.4l0.5 0a11.3 11.3 0 1 0-11.3-11.3l0 48a5.2 5.2 0 0 1-10.4 0z';

function pennyMarkSvg(px = 16, fill = '#ffffff') {
  return `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true"><path fill="${fill}" d="${PENNY_PATH}"/></svg>`;
}

const CANCEL_URLS = [
  { rx: /netflix/i, name: 'Netflix', logo: './brand-logos/hulu.png', url: 'https://www.netflix.com/cancelplan' },
  { rx: /hulu/i, name: 'Hulu (No Ads)', logo: './brand-logos/hulu.png', url: 'https://secure.hulu.com/account' },
  { rx: /xfinity|comcast/i, name: 'Xfinity Fiber', logo: './brand-logos/xfinity.png', url: 'https://www.xfinity.com' },
  { rx: /apple\.com\/bill|itunes|app store|icloud/i, name: 'iCloud+ / Apple', logo: './brand-logos/icloud.png', url: 'https://apps.apple.com/account/subscriptions' },
  { rx: /verizon/i, name: 'Verizon Wireless', logo: './brand-logos/verizon.png', url: 'https://www.verizon.com' },
];

const FINANCIAL_MCPS = [
  {
    id: 'quicken',
    logo: './brand-logos/quicken-simplifi.png',
    name: 'Quicken Simplifi',
    url: 'https://mcp.quicken.com/api/mcp',
    sub: 'Balances, bills & spending · Official OAuth',
    featured: true,
  },
  {
    id: 'monarch',
    logo: './brand-logos/monarch-money.png',
    name: 'Monarch',
    url: 'https://api.monarchmoney.com/mcp',
    sub: 'Read + Write',
    featured: false,
  },
  {
    id: 'ynab',
    logo: './brand-logos/ynab.png',
    name: 'YNAB',
    url: 'https://api.ynab.com/v1/mcp',
    sub: 'Read + Write',
    featured: false,
  },
  {
    id: 'copilot',
    logo: './brand-logos/copilot-money.png',
    name: 'Copilot',
    url: 'https://mcp.copilot.money/v1',
    sub: 'Read-only',
    featured: false,
  },
];

const SPORTS_CONNECTORS = [
  {
    id: 'playmetrics',
    name: 'PlayMetrics',
    logo: './brand-logos/playmetrics.png',
    sampleEvents: [
      { title: 'Club Soccer Practice (PlayMetrics)', date: '2027-01-06', time: '4:30-6:00 PM', loc: 'Field 2', overlap: true },
    ],
  },
  {
    id: 'gamechanger',
    name: 'GameChanger',
    logo: './brand-logos/gamechanger.png',
    sampleEvents: [
      { title: 'Winter Baseball Clinic (GameChanger)', date: '2027-01-09', time: '10:00-11:30 AM', loc: 'Indoor Turf', overlap: false },
    ],
  },
  {
    id: 'teamsnap',
    name: 'TeamSnap',
    logo: './brand-logos/teamsnap.png',
    sampleEvents: [
      { title: 'Futsal League Match (TeamSnap)', date: '2027-01-10', time: '9:00-10:00 AM', loc: 'Court B', overlap: false },
    ],
  },
  {
    id: 'parentsquare',
    name: 'ParentSq.',
    logo: './brand-logos/parentsquare.png',
    sampleEvents: [
      { title: 'Elementary Winter Concert (ParentSquare)', date: '2027-01-06', time: '5:00-6:15 PM', loc: 'School Auditorium', overlap: true },
    ],
  },
];

const isLocalVaultServer = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
if (!isLocalVaultServer && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

const DEFAULT_STATE = {
  familyName: 'Family Household',
  partnerInitials: ['A', 'J'],
  partnerEmail: '',
  checking: 38450,
  targetPool: 40000,
  floor: 15000,
  income: 11400,
  budgetPeriod: 'monthly',
  billFilter: 'all',
  connectedMcp: 'quicken',
  connectedSports: ['playmetrics', 'gamechanger'],
  customMcpUrl: '',
  categories: [
    { key: 'home', label: 'Home & Utilities', icon: 'H', bg: '#e6f4ee', fg: '#196b52', color: '#196b52', spent: 2950, cap: 3200 },
    { key: 'groceries', label: 'Groceries', icon: 'G', bg: '#ebf3fd', fg: '#2a72d6', color: '#2a72d6', spent: 1140, cap: 1500 },
    { key: 'kids', label: 'Kids & School', icon: 'K', bg: '#e8f6f8', fg: '#1791a6', color: '#1791a6', spent: 685, cap: 950 },
    { key: 'dining', label: 'Dining Out', icon: 'D', bg: '#fdecef', fg: '#d63b48', color: '#d63b48', spent: 520, cap: 500 },
    { key: 'cars', label: 'Cars & Gas', icon: 'C', bg: '#fef5e7', fg: '#c97a12', color: '#c97a12', spent: 615, cap: 850 },
    { key: 'subs', label: 'Subscriptions', icon: 'S', bg: '#f2efff', fg: '#7c5cff', color: '#7c5cff', spent: 188, cap: 250 },
    { key: 'fun', label: 'Family Fun', icon: 'F', bg: '#e6f4ee', fg: '#196b52', color: '#196b52', spent: 322, cap: 1250 },
  ],
  quickReview: [
    { id: 'qr1', merchant: 'Costco Wholesale', meta: 'Yesterday · Groceries', amount: 214.8, reviewed: false, logo: './brand-logos/costco.png' },
    { id: 'qr2', merchant: 'Youth Club Soccer', meta: 'PlayMetrics · Kids · Dec 15', amount: 145.0, reviewed: false, logo: './brand-logos/playmetrics.png' },
  ],
  bills: [
    {
      id: 'b_xfinity',
      day: '3rd',
      name: 'Xfinity Fiber',
      logo: './brand-logos/xfinity.png',
      rail: 'Checking ...8821',
      cardKey: 'checking',
      amount: 85.0,
      prevAmount: 65.0,
      negotiatedTarget: 55.0,
      paid: true,
      watchlist: true,
      negotiated: false,
      blocked: false,
      url: 'https://www.xfinity.com',
    },
    { id: 'b2', day: '5th', name: 'PGE Electric', logo: './brand-logos/pge.png', rail: 'Checking ...8821', cardKey: 'checking', amount: 184.0, paid: true, watchlist: false, url: '' },
    {
      id: 'b_hulu',
      day: '12th',
      name: 'Hulu (No Ads)',
      logo: './brand-logos/hulu.png',
      rail: 'Family Amex ...4018',
      cardKey: 'amex',
      amount: 18.99,
      prevAmount: 14.99,
      negotiatedTarget: 9.99,
      unusedDays: 48,
      paid: false,
      watchlist: true,
      blocked: false,
      calledCancel: false,
      url: 'https://secure.hulu.com/account',
    },
    { id: 'b3', day: '15th', name: 'State Farm Auto', logo: './brand-logos/state-farm.png', rail: 'Checking ...8821', cardKey: 'checking', amount: 218.0, paid: true, watchlist: false, url: '' },
    { id: 'b4', day: '22nd', name: 'iCloud+ 2TB Family', logo: './brand-logos/icloud.png', rail: 'Apple Card ...1904', cardKey: 'apple', amount: 9.99, paid: true, watchlist: false, url: 'https://apps.apple.com/account/subscriptions' },
    { id: 'b6', day: '30th', name: 'Verizon Wireless', logo: './brand-logos/verizon.png', rail: 'Checking ...8821', cardKey: 'checking', amount: 142.0, paid: false, watchlist: false, url: 'https://www.verizon.com' },
  ],
  buckets: [
    { id: 'bk_camp', name: 'Summer Camp 2027', monthly: 600, saved: 600, target: 3600, active: false },
    { id: 'bk_rainy', name: 'Rainy Day Buffer', monthly: 400, saved: 3450, target: 10000, active: true },
  ],
  returns: [
    { id: 'ret1', item: 'REI Youth Cleats ($68)', logo: './brand-logos/rei.png', cutoff: 'Return closes Thu', reminded: false },
  ],
  events: [
    { title: 'U11 Club Soccer Practice', date: '2027-01-06', time: '4:30-6:00 PM', loc: 'PlayMetrics · Field 2', overlap: true },
    { title: 'Elementary Winter Concert', date: '2027-01-06', time: '5:00-6:15 PM', loc: 'ParentSquare · Auditorium', overlap: true },
    { title: 'Winter Baseball Clinic', date: '2027-01-09', time: '10:00-11:30 AM', loc: 'GameChanger · Turf', overlap: false },
  ],
  lastPrompt: "Call Xfinity to lower our bill, block Hulu, and sync kids' PlayMetrics + GameChanger schedules.",
  appliedActions: [
    {
      id: 'act_tip',
      logo: './brand-logos/hex.png',
      title: 'Hex Local Voice + Apple Silicon Ready',
      sub: 'Tap Run sample or type any bill call, card lock, or budget update.',
      undoType: null,
      listenTranscript: null,
    },
  ],
};

let state = structuredClone(DEFAULT_STATE);
let activeTab = 'home';

const params = new URLSearchParams(location.search);
if (params.get('mcp')) {
  activeTab = 'connect';
  state.connectedMcp = params.get('mcp') || 'quicken';
} else if (params.get('sports')) {
  activeTab = 'connect';
  const sp = params.get('sports');
  if (sp && !state.connectedSports.includes(sp)) state.connectedSports.push(sp);
} else if (params.get('tab')) {
  activeTab = params.get('tab') || 'home';
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt(n) {
  return '$' + Math.round(Number(n || 0)).toLocaleString('en-US');
}

function computeSummary() {
  const mult = state.budgetPeriod === 'quarterly' ? 3 : 1;
  const totalSpent = state.categories.reduce((s, c) => s + c.spent * mult, 0);
  const totalCap = Math.max(1, state.categories.reduce((s, c) => s + c.cap * mult, 0));
  const usedPct = Math.round((totalSpent / totalCap) * 100);
  const paceTarget = Math.round(totalCap * 0.81);
  const underPace = paceTarget - totalSpent;

  const activeBills = state.bills.filter((b) => !b.blocked && !b.calledCancel);
  const paidSoFar = activeBills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const leftToPay = activeBills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const paidPct = Math.round((paidSoFar / Math.max(1, paidSoFar + leftToPay)) * 100);
  const watchlistOpen = state.bills.filter((b) => b.watchlist && !b.blocked && !b.calledCancel && !b.negotiated);
  const potentialSavings = watchlistOpen.reduce(
    (s, b) => s + (b.id === 'b_xfinity' ? b.amount - (b.negotiatedTarget || 55) : b.amount),
    0
  );

  return { mult, totalSpent, totalCap, usedPct, underPace, paidSoFar, leftToPay, paidPct, watchlistOpen, potentialSavings };
}

function renderConnectScreen() {
  const secondaryMcps = FINANCIAL_MCPS.filter((m) => !m.featured);
  return `
    <div class="ios-row-between">
      <div style="display:flex; align-items:center; gap:6px;">
        <span style="width:22px; height:5px; border-radius:3px; background:var(--ios-brand); display:inline-block;"></span>
        <span style="width:8px; height:5px; border-radius:3px; background:#cbd8d3; display:inline-block;"></span>
        <span style="font-size:0.72rem; font-weight:600; color:var(--ios-ink-secondary);">Step 1 of 2</span>
      </div>
      <button type="button" class="ios-chip-btn" data-action="go-tab" data-target="home">Demo mode</button>
    </div>

    <div>
      <div style="display:flex; align-items:center; gap:9px; margin-bottom:6px;">
        <span class="penny-squircle">${pennyMarkSvg(22)}</span>
        <strong style="font-size:1.08rem;">Penny</strong>
      </div>
      <h1 style="margin:0; font-size:1.42rem; letter-spacing:-0.03em; line-height:1.15;">Meet your private family CFO.</h1>
      <p style="margin:5px 0 0; font-size:0.81rem; color:var(--ios-ink-secondary); line-height:1.38;">
        Connect your finance app in one tap. Voice and AI run privately on your device.
      </p>
    </div>

    <section class="ios-card" style="padding:10px 13px;">
      <div class="ios-kicker" style="margin-bottom:5px;">On-Device Engine &middot; Zero Cloud Logs</div>
      <div class="ios-list-row">
        <div style="display:flex; align-items:center; gap:9px;">
          <span class="ios-icon-box" style="background:#111827; color:#fff;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 12.76c-.02-2.16 1.76-3.2 1.84-3.25-1-1.47-2.56-1.67-3.12-1.7-1.33-.13-2.6.78-3.27.78-.67 0-1.71-.76-2.81-.74-1.45.02-2.79.84-3.53 2.14-1.51 2.61-.39 6.48 1.08 8.6.72 1.04 1.57 2.2 2.7 2.16 1.08-.04 1.5-.7 2.8-.7 1.31 0 1.68.7 2.82.68 1.17-.02 1.9-1.06 2.61-2.1.82-1.2 1.16-2.36 1.18-2.42-.03-.01-2.28-.87-2.3-3.45zM14.2 6.4c.6-.72 1-1.73.89-2.73-.86.04-1.91.57-2.52 1.3-.55.64-1.04 1.66-.91 2.64.96.08 1.94-.49 2.54-1.21z"/></svg>
          </span>
          <div>
            <div style="font-weight:700; font-size:0.83rem;">Apple Silicon Intelligence</div>
            <div style="font-size:0.7rem; color:var(--ios-ink-secondary);">Native on-device reasoning &middot; Zero API fees</div>
          </div>
        </div>
        <span class="ios-pill ios-pill-green">&#10003; Ready</span>
      </div>
      <div class="ios-list-row">
        <div style="display:flex; align-items:center; gap:9px;">
          <img class="brand-logo-img" src="./brand-logos/hex.png" alt="Hex Local Voice" />
          <div>
            <div style="font-weight:700; font-size:0.83rem;">Hex Local Voice</div>
            <div style="font-size:0.7rem; color:var(--ios-ink-secondary);">Private speech &middot; Audio stays on device</div>
          </div>
        </div>
        <span class="ios-pill ios-pill-green">&#10003; Ready</span>
      </div>
    </section>

    ${FINANCIAL_MCPS.filter((m) => m.featured)
      .map(
        (m) => `
      <section class="ios-card ios-card-tinted" style="padding:11px 13px;">
        <div class="ios-row-between" style="margin-bottom:7px;">
          <span class="ios-pill ios-pill-green">RECOMMENDED &middot; 1-CLICK MCP</span>
          <span style="font-size:0.7rem; color:var(--ios-ink-secondary);">Official OAuth</span>
        </div>
        <div class="ios-row-between">
          <div style="display:flex; align-items:center; gap:10px;">
            <img class="brand-logo-img" style="width:38px; height:38px; border-radius:10px;" src="${m.logo}" alt="${esc(m.name)}" />
            <div>
              <div style="font-weight:700; font-size:0.92rem;">${esc(m.name)}</div>
              <div style="font-size:0.73rem; color:var(--ios-ink-secondary);">${esc(m.sub)}</div>
            </div>
          </div>
          <button type="button" class="ios-chip-btn" style="background:var(--ios-brand); color:#fff; padding:7px 14px;" data-action="connect-mcp" data-mcp="${m.id}">
            ${state.connectedMcp === m.id ? 'Connected' : 'Connect'}
          </button>
        </div>
      </section>`
      )
      .join('')}

    <section class="ios-card" style="padding:10px 13px;">
      <div class="ios-row-between" style="margin-bottom:7px;">
        <span class="ios-kicker">More 1-Click Financial MCPs</span>
        <span style="font-size:0.69rem; font-weight:600; color:var(--ios-brand);">Direct OAuth</span>
      </div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
        ${secondaryMcps
          .map(
            (m) => `
          <button
            type="button"
            class="sports-tile"
            style="padding:9px 6px;"
            aria-pressed="${String(state.connectedMcp === m.id)}"
            data-action="connect-mcp"
            data-mcp="${m.id}"
          >
            <img class="brand-logo-img" src="${m.logo}" alt="${esc(m.name)}" />
            <span style="font-size:0.74rem; font-weight:700;">${esc(m.name)}</span>
            <span style="font-size:0.63rem; color:var(--ios-ink-secondary);">${esc(m.sub)}</span>
          </button>`
          )
          .join('')}
      </div>
    </section>

    <section class="ios-card" style="padding:10px 13px;">
      <div class="ios-row-between" style="margin-bottom:7px;">
        <span class="ios-kicker">Kids' Sports &amp; School</span>
        <span class="ios-pill ios-pill-green">No email access needed</span>
      </div>
      <div class="sports-grid-4">
        ${SPORTS_CONNECTORS.map(
          (sp) => `
          <button
            type="button"
            class="sports-tile"
            aria-pressed="${String(state.connectedSports.includes(sp.id))}"
            data-action="toggle-sports"
            data-sports="${sp.id}"
          >
            <img class="brand-logo-img brand-logo-sm" src="${sp.logo}" alt="${esc(sp.name)}" />
            <span>${esc(sp.name)}</span>
          </button>`
        ).join('')}
      </div>
    </section>

    <button type="button" class="ios-primary-capsule" data-action="connect-mcp" data-mcp="quicken">
      <span>Continue with Quicken Simplifi &rarr;</span>
    </button>
  `;
}

function renderHomeScreen() {
  const s = computeSummary();
  const hulu = state.bills.find((b) => b.id === 'b_hulu');
  const xfin = state.bills.find((b) => b.id === 'b_xfinity');
  const unreviewed = state.quickReview.filter((q) => !q.reviewed);
  const cushionPct = Math.min(100, Math.round((state.checking / Math.max(1, state.targetPool)) * 100));

  return `
    <div class="ios-row-between">
      <button type="button" class="ios-family-chip" data-action="open-connect" style="cursor:pointer;">
        <span class="ios-family-dot">${pennyMarkSvg(14)}</span>
        <span>${esc(state.familyName)}</span>
        <span style="color:var(--ios-ink-tertiary);">&or;</span>
      </button>
      <span class="ios-avatars">
        <span class="ios-avatar" style="background:var(--ios-brand);">${esc(state.partnerInitials[0])}</span>
        <span class="ios-avatar" style="background:var(--ios-blue);">${esc(state.partnerInitials[1])}</span>
      </span>
    </div>

    <section class="ios-card ios-card-tinted">
      <div class="ios-row-between" style="margin-bottom:6px;">
        <div style="display:flex; align-items:center; gap:7px; font-weight:700; font-size:0.84rem;">
          <span class="ios-family-dot" style="width:22px; height:22px;">${pennyMarkSvg(14)}</span>
          <span>Penny &middot; Evening check-in</span>
        </div>
        <span class="ios-pill ios-pill-green">&bull; Ready to talk</span>
      </div>
      <div style="font-size:0.83rem; line-height:1.4; margin-bottom:9px;">
        You're ${fmt(Math.abs(s.underPace))} ${s.underPace >= 0 ? 'under' : 'over'} December pace. ${
          xfin && !xfin.negotiated
            ? 'Want me to call Xfinity to lower your $85 bill or block unused Hulu?'
            : 'Xfinity rate lowered (-$30/mo). Ask or tell Penny to update anything.'
        }
      </div>
      <form id="home-quick-ask" class="ios-voice-input">
        <input
          id="home-ask-input"
          type="text"
          placeholder="Ask or tell Penny to update..."
          style="border:0; background:transparent; outline:none; flex:1; font-family:var(--ios-font); font-size:0.8rem; color:var(--ios-ink);"
        />
        <button type="button" class="ios-voice-orb" data-action="voice-dictate" title="Speak with Hex / On-Device Voice">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="10" x2="4" y2="14"/><line x1="9" y1="6" x2="9" y2="18"/><line x1="14" y1="8" x2="14" y2="16"/><line x1="19" y1="10" x2="19" y2="14"/></svg>
        </button>
      </form>
      <div class="ios-action-chips">
        ${
          xfin
            ? `<button type="button" class="ios-chip-btn" data-action="open-call-approval" data-bill="b_xfinity" data-mode="negotiate_rate">
                ${xfin.negotiated ? '&#10003; Xfinity -$30/mo' : 'Call Xfinity (-$30/mo)'}
              </button>`
            : ''
        }
        ${
          hulu
            ? `<button type="button" class="ios-chip-btn" data-action="open-bill-sheet" data-bill="b_hulu">
                ${hulu.blocked || hulu.calledCancel ? '&#10003; Hulu Cut ($18.99)' : 'Block Hulu ($18.99)'}
              </button>`
            : ''
        }
      </div>
    </section>

    <section class="ios-card">
      <div class="ios-row-between">
        <div>
          <span style="font-size:1.45rem; font-weight:700; letter-spacing:-0.03em;">${fmt(s.totalSpent)}</span>
          <span style="font-size:0.82rem; color:var(--ios-ink-secondary);"> spent in Dec</span>
        </div>
        <span class="ios-pill ${s.underPace >= 0 ? 'ios-pill-green' : 'ios-pill-coral'}">
          &bull; ${fmt(Math.abs(s.underPace))} ${s.underPace >= 0 ? 'under' : 'over'}
        </span>
      </div>
      <div style="font-size:0.74rem; color:var(--ios-ink-secondary); margin-bottom:6px;">
        ${fmt(s.totalSpent + 470)} at this point last month
      </div>
      <svg viewBox="0 0 280 78" width="100%" height="74" aria-label="Monthly spending pace curve">
        <line x1="8" y1="64" x2="270" y2="18" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 4" />
        <path d="M 8 64 L 64 56 L 122 48 L 176 41 L 218 34 L 218 68 L 8 68 Z" fill="rgba(25, 107, 82, 0.12)" />
        <path d="M 8 64 L 64 56 L 122 48 L 176 41 L 218 34" fill="none" stroke="#196b52" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="218" cy="34" r="4.5" fill="#196b52" stroke="#ffffff" stroke-width="2" />
        <text x="216" y="15" font-size="9.5" fill="#8e99a8">${fmt(s.totalCap)} cap</text>
      </svg>
      <div class="ios-row-between" style="font-size:0.68rem; color:var(--ios-ink-tertiary);">
        <span>Dec 1</span>
        <span>Dec 15</span>
        <span>Dec 31</span>
      </div>
    </section>

    <div class="ios-row-between" style="padding:0 2px;">
      <span class="ios-kicker">Needs a Quick Look</span>
      <button type="button" style="border:0; background:none; color:var(--ios-brand); font-weight:600; font-size:0.75rem; cursor:pointer;" data-action="mark-reviewed">
        ${unreviewed.length ? 'Mark all reviewed' : 'All reviewed ✓'}
      </button>
    </div>

    <section class="ios-card" style="padding:8px 14px;">
      ${state.quickReview
        .map(
          (q) => `
        <div class="ios-list-row">
          <div style="display:flex; align-items:center; gap:10px;">
            <img class="brand-logo-img" src="${q.logo}" alt="${esc(q.merchant)}" />
            <div>
              <div style="font-weight:700; font-size:0.84rem;">${esc(q.merchant)}</div>
              <div style="font-size:0.71rem; color:var(--ios-ink-secondary);">${esc(q.meta)}</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <strong style="font-size:0.86rem;">$${q.amount.toFixed(2)}</strong>
            ${!q.reviewed ? '<span style="width:7px; height:7px; border-radius:50%; background:var(--ios-blue);"></span>' : ''}
          </div>
        </div>`
        )
        .join('')}
    </section>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:9px;">
      <div class="ios-card" style="padding:11px 12px;">
        <div class="ios-row-between">
          <span class="ios-kicker" style="color:var(--ios-amber);">In 2 Days</span>
          <strong style="font-size:0.84rem;">$184</strong>
        </div>
        <div style="display:flex; align-items:center; gap:6px; margin-top:5px;">
          <img class="brand-logo-img brand-logo-sm" src="./brand-logos/pge.png" alt="PGE" />
          <span style="font-weight:700; font-size:0.81rem;">PGE Electric</span>
        </div>
      </div>
      <div class="ios-card" style="padding:11px 12px; cursor:pointer;" data-action="edit-checking" title="Tap to update checking cash">
        <div class="ios-row-between">
          <span class="ios-kicker">Cushion</span>
          <strong style="font-size:0.78rem; color:var(--ios-brand);">${cushionPct}%</strong>
        </div>
        <div style="font-weight:700; font-size:0.81rem; margin-top:5px;">${fmt(state.checking)} / ${fmt(state.targetPool)}</div>
        <div class="ios-progress-track" style="width:100%; margin-top:6px;">
          <div class="ios-progress-fill" style="width:${cushionPct}%; background:var(--ios-brand);"></div>
        </div>
      </div>
    </div>
  `;
}

function renderBudgetScreen() {
  const s = computeSummary();
  const circ = 2 * Math.PI * 38;
  let offset = 0;
  const arcs = state.categories
    .map((c) => {
      const val = c.spent * s.mult;
      const len = Math.max(2, (val / Math.max(1, s.totalCap)) * circ);
      const svg = `<circle cx="50" cy="50" r="38" fill="none" stroke="${c.color}" stroke-width="12" stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
      offset += len + 1.5;
      return svg;
    })
    .join('');

  return `
    <div class="ios-row-between">
      <h1 style="margin:0; font-size:1.5rem; letter-spacing:-0.03em;">Budget</h1>
      <div class="ios-segmented" role="tablist">
        <button type="button" class="ios-seg-btn" data-action="set-period" data-period="monthly" aria-selected="${String(state.budgetPeriod === 'monthly')}">Monthly</button>
        <button type="button" class="ios-seg-btn" data-action="set-period" data-period="quarterly" aria-selected="${String(state.budgetPeriod === 'quarterly')}">Quarterly</button>
      </div>
    </div>

    <div class="ios-card" style="padding:9px 14px; text-align:center; font-weight:700; font-size:0.86rem;">
      ${state.budgetPeriod === 'quarterly' ? 'Q4 2026 (Oct - Dec)' : 'December 2026'}
    </div>

    <section class="ios-card">
      <div class="ios-row-between" style="justify-content:space-around; text-align:center;">
        <div>
          <div style="font-size:1.3rem; font-weight:700;">${fmt(s.totalSpent)}</div>
          <div style="font-size:0.72rem; color:var(--ios-ink-secondary);">spent</div>
        </div>
        <svg width="102" height="102" viewBox="0 0 100 100" aria-label="Budget donut chart">
          <circle cx="50" cy="50" r="38" fill="none" stroke="#e9eef3" stroke-width="12" />
          <g transform="rotate(-90 50 50)">${arcs}</g>
          <text x="50" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="#111827">${s.usedPct}%</text>
          <text x="50" y="62" text-anchor="middle" font-size="9.5" fill="#8e99a8">used</text>
        </svg>
        <div>
          <div style="font-size:1.3rem; font-weight:700;">${fmt(s.totalCap)}</div>
          <div style="font-size:0.72rem; color:var(--ios-ink-secondary);">total budget</div>
        </div>
      </div>
    </section>

    <section class="ios-card">
      <div class="ios-row-between ios-kicker" style="margin-bottom:6px;">
        <span>Category (tap to edit cap)</span>
        <span>Spent / Budget</span>
      </div>
      ${state.categories
        .map((c) => {
          const spent = c.spent * s.mult;
          const cap = c.cap * s.mult;
          const pct = Math.min(100, Math.round((spent / Math.max(1, cap)) * 100));
          const over = spent > cap;
          return `
          <div class="ios-list-row" style="cursor:pointer;" data-action="edit-cat-cap" data-cat="${c.key}">
            <div style="display:flex; align-items:center; gap:9px;">
              <span class="ios-icon-box" style="background:${c.bg}; color:${c.fg};">${c.icon}</span>
              <span style="font-weight:600; font-size:0.84rem;">${esc(c.label)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <strong style="font-size:0.82rem; color:${over ? 'var(--ios-coral)' : 'var(--ios-ink)'};">${fmt(spent)}</strong>
              <div class="ios-progress-track">
                <div class="ios-progress-fill" style="width:${pct}%; background:${over ? 'var(--ios-coral)' : c.color};"></div>
              </div>
              <span style="font-size:0.76rem; color:var(--ios-ink-secondary); min-width:46px; text-align:right;">${fmt(cap)}</span>
            </div>
          </div>`;
        })
        .join('')}
    </section>
  `;
}

function renderBillsScreen() {
  const s = computeSummary();
  const circ = 2 * Math.PI * 36;
  const arcLen = (s.paidPct / 100) * circ;
  const filtered = state.bills.filter((b) => {
    if (state.billFilter === 'amex') return b.cardKey === 'amex';
    if (state.billFilter === 'watchlist') return b.watchlist;
    return true;
  });

  return `
    <div class="ios-row-between">
      <h1 style="margin:0; font-size:1.5rem; letter-spacing:-0.03em;">Bills</h1>
      <span class="ios-pill ios-pill-green">${state.bills.length} tracked</span>
    </div>

    <div style="display:flex; gap:7px; flex-wrap:wrap;">
      <button type="button" class="ios-chip-btn" style="${state.billFilter === 'all' ? 'background:var(--ios-brand); color:#fff;' : 'background:#fff;'}" data-action="filter-bills" data-filter="all">
        All &middot; ${state.bills.length}
      </button>
      <button type="button" class="ios-chip-btn" style="${state.billFilter === 'amex' ? 'background:var(--ios-brand); color:#fff;' : 'background:#fff; color:var(--ios-ink-secondary);'}" data-action="filter-bills" data-filter="amex">
        Amex ...4018
      </button>
      <button type="button" class="ios-chip-btn" style="${state.billFilter === 'watchlist' ? 'background:var(--ios-amber); color:#fff;' : 'background:#fff; color:var(--ios-amber);'}" data-action="filter-bills" data-filter="watchlist">
        &bull; Watchlist &middot; ${s.watchlistOpen.length}
      </button>
    </div>

    <section class="ios-card">
      <div class="ios-row-between" style="justify-content:space-around; text-align:center;">
        <div>
          <div style="font-size:1.25rem; font-weight:700;">${fmt(s.leftToPay)}</div>
          <div style="font-size:0.72rem; color:var(--ios-ink-secondary);">left to pay</div>
        </div>
        <svg width="92" height="92" viewBox="0 0 100 100" aria-label="Bills paid ring">
          <circle cx="50" cy="50" r="36" fill="none" stroke="#e9eef3" stroke-width="11" />
          <g transform="rotate(-90 50 50)">
            <circle cx="50" cy="50" r="36" fill="none" stroke="#196b52" stroke-width="11" stroke-linecap="round" stroke-dasharray="${arcLen.toFixed(1)} ${circ.toFixed(1)}" />
          </g>
          <text x="50" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="#111827">${s.paidPct}%</text>
          <text x="50" y="61" text-anchor="middle" font-size="9.5" fill="#8e99a8">paid</text>
        </svg>
        <div>
          <div style="font-size:1.25rem; font-weight:700;">${fmt(s.paidSoFar)}</div>
          <div style="font-size:0.72rem; color:var(--ios-ink-secondary);">paid so far</div>
        </div>
      </div>
    </section>

    ${
      s.watchlistOpen.length
        ? `<div class="ios-card" style="background:var(--ios-amber-soft); border-color:#f3d6a4; cursor:pointer;" data-action="open-bill-sheet" data-bill="${s.watchlistOpen[0].id}">
            <div class="ios-row-between">
              <div style="display:flex; align-items:center; gap:9px;">
                <span class="ios-family-dot" style="background:var(--ios-amber);">${pennyMarkSvg(13)}</span>
                <div>
                  <div style="font-weight:700; font-size:0.83rem; color:#8a5107;">
                    Penny can save ~$${s.potentialSavings.toFixed(0)}/mo
                  </div>
                  <div style="font-size:0.72rem; color:#9a5d0c;">Have Penny call Xfinity or cancel unused Hulu</div>
                </div>
              </div>
              <span style="color:#8a5107; font-weight:700;">&rsaquo;</span>
            </div>
          </div>`
        : ''
    }

    <section class="ios-card">
      <div class="ios-row-between ios-kicker" style="margin-bottom:6px;">
        <span>December Schedule</span>
        <span>Tap bill to call or lock</span>
      </div>
      ${filtered
        .map(
          (b) => `
        <div
          class="ios-list-row"
          style="${b.watchlist && !b.blocked && !b.calledCancel && !b.negotiated ? 'background:#fff9f0; margin:0 -8px; padding:8px; border-radius:12px;' : ''} cursor:pointer;"
          data-action="open-bill-sheet"
          data-bill="${b.id}"
        >
          <div style="display:flex; align-items:center; gap:9px;">
            <span style="font-size:0.7rem; color:var(--ios-ink-tertiary); min-width:26px;">${esc(b.day)}</span>
            <img class="brand-logo-img brand-logo-sm" src="${b.logo}" alt="${esc(b.name)}" />
            <div>
              <div style="font-weight:700; font-size:0.83rem; ${b.blocked || b.calledCancel ? 'text-decoration:line-through; color:var(--ios-ink-tertiary);' : ''}">${esc(b.name)}</div>
              <div style="font-size:0.7rem; color:${b.watchlist && !b.blocked && !b.negotiated ? 'var(--ios-amber)' : 'var(--ios-ink-secondary)'};">
                ${esc(b.rail)}${b.unusedDays && !b.blocked ? ` · Unused ${b.unusedDays}d` : ''}${b.negotiated ? ' · Lowered -$30/mo' : ''}${b.blocked ? ' · Blocked on card' : ''}${b.calledCancel ? ' · Canceled by Penny' : ''}
              </div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:7px;">
            <strong style="font-size:0.83rem;">$${b.amount.toFixed(2)}</strong>
            <span style="font-size:0.78rem; color:${b.blocked || b.calledCancel ? 'var(--ios-coral)' : b.paid || b.negotiated ? 'var(--ios-brand)' : 'var(--ios-ink-tertiary)'};">
              ${b.blocked ? 'Blocked' : b.calledCancel ? 'Cut' : b.paid ? '&#10003;' : '&rsaquo;'}
            </span>
          </div>
        </div>`
        )
        .join('')}
    </section>
  `;
}

function renderPennyTalkScreen() {
  const annualSavings =
    (state.bills.find((b) => b.id === 'b_xfinity')?.negotiated ? 360 : 0) +
    (state.bills.find((b) => b.id === 'b_hulu')?.blocked || state.bills.find((b) => b.id === 'b_hulu')?.calledCancel ? 228 : 0);
  const projectedCushion = state.checking + annualSavings;

  return `
    <div class="ios-row-between">
      <h1 style="margin:0; font-size:1.45rem; letter-spacing:-0.03em;">Ask Penny</h1>
      <span class="ios-pill ios-pill-green">Private on iPhone</span>
    </div>

    <div class="ios-card" style="padding:10px 13px;">
      <div class="ios-row-between">
        <div style="display:flex; align-items:center; gap:9px;">
          <button type="button" class="ios-voice-orb" data-action="voice-dictate" title="Start Hex / Web Speech voice input">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="10" x2="4" y2="14"/><line x1="9" y1="6" x2="9" y2="18"/><line x1="14" y1="8" x2="14" y2="16"/><line x1="19" y1="10" x2="19" y2="14"/></svg>
          </button>
          <div>
            <div style="font-weight:700; font-size:0.82rem;" id="voice-status-label">Hex Local Voice &middot; Ready</div>
            <div style="font-size:0.7rem; color:var(--ios-ink-secondary);">Audio stays 100% on your device</div>
          </div>
        </div>
        <button type="button" class="ios-chip-btn" data-action="run-demo-voice">Run sample</button>
      </div>
    </div>

    <div class="ios-chat-bubble-user">"${esc(state.lastPrompt)}"</div>

    <section class="ios-card">
      <div class="ios-row-between" style="margin-bottom:8px;">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="ios-family-dot" style="width:20px; height:20px; background:var(--ios-brand-soft);">${pennyMarkSvg(13, '#196b52')}</span>
          <strong style="font-size:0.85rem;">Done: ${state.appliedActions.length} update${state.appliedActions.length === 1 ? '' : 's'} applied</strong>
        </div>
        <span style="font-size:0.7rem; color:var(--ios-ink-tertiary);">Just now</span>
      </div>
      ${state.appliedActions
        .map(
          (a, idx) => `
        <div class="ios-list-row">
          <div style="display:flex; align-items:center; gap:9px;">
            ${a.logo ? `<img class="brand-logo-img brand-logo-sm" src="${a.logo}" alt="" />` : ''}
            <div>
              <div style="font-weight:700; font-size:0.81rem;">${esc(a.title)}</div>
              <div style="font-size:0.71rem; color:var(--ios-ink-secondary);">${esc(a.sub)}</div>
            </div>
          </div>
          ${
            a.listenTranscript
              ? `<button type="button" class="ios-chip-btn" data-action="listen-call" data-idx="${idx}">&#9654; Listen</button>`
              : a.undoType
                ? `<button type="button" class="ios-chip-btn" style="background:#f3f5f8; color:var(--ios-ink);" data-action="undo-item" data-idx="${idx}">Undo</button>`
                : ''
          }
        </div>`
        )
        .join('')}

      <div class="ios-row-between" style="margin-top:10px; padding:8px 11px; border-radius:11px; background:var(--ios-brand-soft); color:var(--ios-brand); font-size:0.77rem; font-weight:700;">
        <span>Annual savings +${fmt(annualSavings)}/yr</span>
        <span>Cushion ${fmt(projectedCushion)}</span>
      </div>

      <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
        <button type="button" class="ios-chip-btn" style="background:var(--ios-brand); color:#fff; padding:7px 13px;" data-action="share-partner">
          Send Spouse Summary
        </button>
        <button type="button" class="ios-chip-btn" style="background:#f3f5f8; color:var(--ios-ink); padding:7px 13px;" data-action="go-tab" data-target="budget">
          View Budget
        </button>
      </div>
    </section>

    <div class="ios-action-chips">
      <button type="button" class="ios-chip-btn" data-prompt="Call Xfinity to lower our bill, block Hulu, and sync PlayMetrics + GameChanger">Call Xfinity + Block Hulu</button>
      <button type="button" class="ios-chip-btn" data-prompt="Can we afford $320 for weekend ski passes?">Afford $320 passes?</button>
    </div>

    <form id="penny-talk-form" class="ios-composer-bar" style="margin-top:auto;">
      <label for="penny-talk-input" class="visually-hidden">Ask or tell Penny to update</label>
      <input id="penny-talk-input" type="text" placeholder="Ask or update anything..." required />
      <button type="button" class="ios-voice-orb" style="background:#edf5f1; color:var(--ios-brand);" data-action="voice-dictate" title="Dictate by voice">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><line x1="12" y1="18" x2="12" y2="21"/></svg>
      </button>
      <button type="submit" class="ios-voice-orb" title="Send">&#8593;</button>
    </form>
  `;
}

function renderFamilyScreen() {
  return `
    <div class="ios-row-between">
      <h1 style="margin:0; font-size:1.45rem; letter-spacing:-0.03em;">Family &amp; Sports</h1>
      <span class="ios-pill ios-pill-green">No email access needed</span>
    </div>

    <section class="ios-card" style="background:var(--ios-amber-soft); border-color:#f3d6a4;">
      <div class="ios-kicker" style="color:#8a5107; margin-bottom:6px;">Open Return Cutoffs</div>
      ${state.returns
        .map(
          (r) => `
        <div class="ios-list-row" style="border-bottom:0;">
          <div style="display:flex; align-items:center; gap:9px;">
            <img class="brand-logo-img brand-logo-sm" src="${r.logo}" alt="REI" />
            <div>
              <div style="font-weight:700; font-size:0.83rem; color:#6b3e04;">${esc(r.item)}</div>
              <div style="font-size:0.72rem; color:#8a5107;">${esc(r.cutoff)}</div>
            </div>
          </div>
          <button type="button" class="ios-chip-btn" style="background:#fff; color:#8a5107;" data-action="toggle-return" data-ret="${r.id}">
            ${r.reminded ? 'Armed ✓' : 'Remind 9am'}
          </button>
        </div>`
        )
        .join('')}
    </section>

    <section class="ios-card">
      <div class="ios-row-between" style="margin-bottom:7px;">
        <span class="ios-kicker">1-Tap Sports &amp; School Feeds (.ics)</span>
        <span style="font-size:0.7rem; color:var(--ios-brand); font-weight:600;">${state.connectedSports.length} synced</span>
      </div>
      <div class="sports-grid-4">
        ${SPORTS_CONNECTORS.map(
          (sp) => `
          <button
            type="button"
            class="sports-tile"
            aria-pressed="${String(state.connectedSports.includes(sp.id))}"
            data-action="toggle-sports"
            data-sports="${sp.id}"
          >
            <img class="brand-logo-img brand-logo-sm" src="${sp.logo}" alt="${esc(sp.name)}" />
            <span>${esc(sp.name)}</span>
          </button>`
        ).join('')}
      </div>
    </section>

    <section class="ios-card">
      <div class="ios-row-between" style="margin-bottom:6px;">
        <span class="ios-kicker">Upcoming Family Schedule</span>
        <span style="font-size:0.72rem; color:var(--ios-coral); font-weight:600;">
          ${state.events.filter((e) => e.overlap).length} overlap alerts
        </span>
      </div>
      ${state.events
        .map(
          (e) => `
        <div class="ios-list-row">
          <div>
            <div style="font-weight:700; font-size:0.82rem;">${esc(e.title)}</div>
            <div style="font-size:0.7rem; color:var(--ios-ink-secondary);">${esc(e.date)} &middot; ${esc(e.time)} &middot; ${esc(e.loc)}</div>
          </div>
          <span class="ios-pill ${e.overlap ? 'ios-pill-coral' : 'ios-pill-green'}">${e.overlap ? 'Overlap' : 'Clear'}</span>
        </div>`
        )
        .join('')}
    </section>
  `;
}

function openBillSheet(billId) {
  const bill = state.bills.find((b) => b.id === billId);
  if (!bill) return;
  const backdrop = document.getElementById('ios-sheet-backdrop');
  const content = document.getElementById('ios-sheet-content');
  if (!backdrop || !content) return;

  const diff = bill.prevAmount ? (bill.amount - bill.prevAmount).toFixed(2) : '0.00';
  content.innerHTML = `
    <div class="ios-sheet-grabber"></div>
    <div class="ios-row-between">
      <span class="ios-kicker">Monthly Subscription / Bill</span>
      <button type="button" class="mobile-util-btn" data-action="close-sheet">Close</button>
    </div>

    <div style="text-align:center; padding:4px 0;">
      <img class="brand-logo-img brand-logo-lg" src="${bill.logo}" alt="${esc(bill.name)}" style="margin-bottom:4px;" />
      <div style="font-size:1.32rem; font-weight:700;">${esc(bill.name)}</div>
      <div style="font-size:0.79rem; color:var(--ios-ink-secondary); margin-top:2px;">
        $${bill.amount.toFixed(2)} every ${esc(bill.day)} on ${esc(bill.rail)}
      </div>
      <div style="font-size:0.75rem; color:var(--ios-ink-secondary);">
        ${bill.unusedDays ? `No activity in ${bill.unusedDays} days · ` : ''}$${(bill.amount * 12).toFixed(2)} / year
      </div>
    </div>

    <div class="ios-card" style="background:#f8fafc;">
      <div class="ios-row-between">
        <span class="ios-kicker">Price History</span>
        ${Number(diff) > 0 ? `<span class="ios-pill ios-pill-amber">+$${diff}/mo since Sep</span>` : ''}
      </div>
      <svg viewBox="0 0 260 60" width="100%" height="58" style="margin-top:6px;">
        <line x1="24" y1="44" x2="88" y2="44" stroke="#d63b48" stroke-width="2.2" />
        <line x1="88" y1="44" x2="152" y2="30" stroke="#d63b48" stroke-width="2.2" />
        <line x1="152" y1="30" x2="210" y2="20" stroke="#d63b48" stroke-width="2.2" />
        <circle cx="24" cy="44" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <circle cx="88" cy="44" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <circle cx="152" cy="30" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <circle cx="210" cy="20" r="4" fill="#fff" stroke="#d63b48" stroke-width="2.2" />
        <text x="12" y="34" font-size="9.5" fill="#5b6573">$${(bill.prevAmount || bill.amount).toFixed(2)}</text>
        <text x="192" y="13" font-size="9.5" font-weight="700" fill="#d63b48">$${bill.amount.toFixed(2)}</text>
      </svg>
    </div>

    <div class="ios-card" style="background:#f8fafc;">
      <div style="display:flex; gap:10px; align-items:flex-start; padding-bottom:10px; border-bottom:1px solid var(--ios-border);">
        <span class="ios-icon-box" style="background:var(--ios-brand-soft); color:var(--ios-brand);">&#10003;</span>
        <div>
          <div style="font-weight:700; font-size:0.85rem;">Safe to cancel or block</div>
          <div style="font-size:0.74rem; color:var(--ios-ink-secondary); line-height:1.36;">
            No utilities, insurance, or school bills share this charge. Blocking protects ${esc(bill.rail)}.
          </div>
        </div>
      </div>
      <div class="ios-row-between" style="padding-top:10px;">
        <div>
          <div style="font-weight:700; font-size:0.83rem;">Block future charges on card</div>
          <div style="font-size:0.71rem; color:var(--ios-ink-secondary);">Auto-decline after Dec 31</div>
        </div>
        <button
          type="button"
          class="ios-switch"
          role="switch"
          data-action="toggle-bill-block"
          data-bill="${bill.id}"
          aria-checked="${String(Boolean(bill.blocked))}"
          aria-label="Block future charges"
        ></button>
      </div>
    </div>

    <button
      type="button"
      class="ios-primary-capsule"
      data-action="open-call-approval"
      data-bill="${bill.id}"
      data-mode="${bill.id === 'b_xfinity' ? 'negotiate_rate' : 'cancel'}"
    >
      ${bill.id === 'b_xfinity' ? 'Have Penny Call to Lower Rate' : 'Have Penny Call to Cancel'}
    </button>
    <div style="text-align:center; font-size:0.71rem; color:var(--ios-ink-secondary); margin-top:-4px;">
      Penny dials, waits on hold &amp; confirms with you before finishing
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      ${
        bill.url
          ? `<a href="${esc(bill.url)}" target="_blank" rel="noopener noreferrer" class="ios-secondary-capsule" style="text-decoration:none; text-align:center; font-size:0.8rem; padding:10px 12px;">
              Open Cancel Page &nearr;
            </a>`
          : '<button type="button" class="ios-secondary-capsule" data-action="close-sheet" style="font-size:0.8rem; padding:10px 12px;">Close</button>'
      }
      <button
        type="button"
        class="ios-secondary-capsule"
        style="font-size:0.8rem; padding:10px 12px; color:var(--ios-brand); border-color:#b9decb; background:var(--ios-brand-soft);"
        data-action="open-call-approval"
        data-bill="${bill.id}"
        data-mode="negotiate_rate"
      >
        Negotiate Rate
      </button>
    </div>
  `;
  backdrop.hidden = false;
}

function openCallApprovalSheet(billId, mode = 'cancel') {
  const bill = state.bills.find((b) => b.id === billId);
  if (!bill) return;
  const backdrop = document.getElementById('ios-sheet-backdrop');
  const content = document.getElementById('ios-sheet-content');
  if (!backdrop || !content) return;

  const targetRate = bill.negotiatedTarget || Math.max(9.99, Math.round(bill.amount * 0.65));
  const script =
    mode === 'cancel'
      ? `Penny will dial ${bill.name} support, wait on hold, decline retention add-ons, request immediate cancellation of $${bill.amount.toFixed(2)}/mo with written confirmation, and ring you before accepting any fee.`
      : `Penny will dial ${bill.name} loyalty desk, wait on hold, cite competing fiber/streaming offers to lower $${bill.amount.toFixed(2)}/mo toward $${targetRate.toFixed(2)}/mo (max 12-month term, zero equipment fee), and confirm final terms with you before locking in.`;

  content.innerHTML = `
    <div class="ios-sheet-grabber"></div>
    <div class="ios-row-between">
      <span class="ios-pill ios-pill-green">Opt-In PSTN Voice Call</span>
      <button type="button" class="mobile-util-btn" data-action="close-sheet">Cancel</button>
    </div>

    <div style="display:flex; align-items:center; gap:11px;">
      <img class="brand-logo-img brand-logo-lg" src="${bill.logo}" alt="${esc(bill.name)}" />
      <div>
        <div style="font-size:1.12rem; font-weight:700;">
          ${mode === 'cancel' ? `Approve Call to Cancel ${esc(bill.name)}` : `Approve Rate Negotiation: ${esc(bill.name)}`}
        </div>
        <div style="font-size:0.76rem; color:var(--ios-ink-secondary);">
          ${mode === 'cancel' ? `Saves $${(bill.amount * 12).toFixed(0)}/yr` : `Target $${bill.amount.toFixed(0)}/mo -> $${targetRate.toFixed(0)}/mo`}
        </div>
      </div>
    </div>

    <div class="ios-card" style="background:#f8fafc;">
      <div class="ios-kicker" style="margin-bottom:5px;">Pre-Call Script &amp; Guardrails</div>
      <div style="font-size:0.79rem; line-height:1.44; color:var(--ios-ink);">
        ${esc(script)}
      </div>
    </div>

    <div class="ios-card" style="background:var(--ios-brand-soft); border-color:#b9decb; font-size:0.75rem; color:var(--ios-brand);">
      <strong>Privacy boundary:</strong> Hex speech &amp; Apple Silicon stay 100% on-device. Only this approved merchant call uses an outbound telephony bridge, and full audio + transcript return to your vault.
    </div>

    <button
      type="button"
      class="ios-primary-capsule"
      data-action="confirm-penny-call"
      data-bill="${bill.id}"
      data-mode="${mode}"
    >
      Approve &amp; Place Call Now
    </button>
  `;
  backdrop.hidden = false;
}

async function confirmAndRunPennyCall(billId, mode) {
  const bill = state.bills.find((b) => b.id === billId);
  if (!bill) return;
  const targetRate = bill.negotiatedTarget || Math.max(9.99, Math.round(bill.amount * 0.65));

  // Best-effort sync to authenticated personal vault API if signed in locally
  try {
    await fetch('/api/penny/call-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vendorName: bill.name,
        actionType: mode,
        currentMonthlyDollars: bill.amount,
        targetMonthlyDollars: mode === 'negotiate_rate' ? targetRate : null,
        maxContractMonths: 12,
        userApproved: true,
      }),
    });
  } catch {}

  if (mode === 'cancel') {
    bill.calledCancel = true;
    bill.blocked = true;
    state.lastPrompt = `Approve Penny call to cancel ${bill.name} ($${bill.amount.toFixed(2)}/mo)`;
    state.appliedActions.unshift({
      logo: bill.logo,
      title: `Called ${bill.name} · Canceled ($${bill.amount.toFixed(2)}/mo)`,
      sub: `3m 18s · Confirmation #PN-${Math.floor(1000 + Math.random() * 9000)} · Card blocked`,
      undoType: null,
      listenTranscript: `Representative confirmed immediate cancellation of ${bill.name} ($${bill.amount.toFixed(2)}/mo) with zero early termination fee. Amex renewal block armed.`,
    });
  } else {
    const saved = Math.max(0, bill.amount - targetRate);
    bill.negotiated = true;
    bill.amount = targetRate;
    state.lastPrompt = `Approve Penny call to lower ${bill.name} to $${targetRate.toFixed(0)}/mo`;
    state.appliedActions.unshift({
      logo: bill.logo,
      title: `Called ${bill.name} · Saved $${saved.toFixed(0)}/mo`,
      sub: `4m 12s · Promotional loyalty rate $${targetRate.toFixed(0)}/mo (12 mo)`,
      undoType: null,
      listenTranscript: `Loyalty desk applied 12-month promotional rate of $${targetRate.toFixed(2)}/mo (down from $${(targetRate + saved).toFixed(2)}/mo), saving $${(saved * 12).toFixed(0)}/yr with no 24-month lock-in.`,
    });
  }

  document.getElementById('ios-sheet-backdrop').hidden = true;
  activeTab = 'penny';
  renderApp();
}

function openTranscriptSheet(actionItem) {
  const backdrop = document.getElementById('ios-sheet-backdrop');
  const content = document.getElementById('ios-sheet-content');
  if (!backdrop || !content || !actionItem) return;

  content.innerHTML = `
    <div class="ios-sheet-grabber"></div>
    <div class="ios-row-between">
      <span class="ios-kicker">Verified Call Recording &amp; Transcript</span>
      <button type="button" class="mobile-util-btn" data-action="close-sheet">Done</button>
    </div>
    <div style="display:flex; align-items:center; gap:10px;">
      ${actionItem.logo ? `<img class="brand-logo-img" src="${actionItem.logo}" alt="" />` : ''}
      <div>
        <div style="font-weight:700; font-size:0.95rem;">${esc(actionItem.title)}</div>
        <div style="font-size:0.75rem; color:var(--ios-ink-secondary);">${esc(actionItem.sub)}</div>
      </div>
    </div>
    <div class="ios-card" style="background:#f8fafc; font-size:0.81rem; line-height:1.45;">
      ${esc(actionItem.listenTranscript)}
    </div>
  `;
  backdrop.hidden = false;
}

function executeNaturalPrompt(rawPrompt) {
  const q = rawPrompt.trim();
  if (!q) return;
  state.lastPrompt = q;
  const lower = q.toLowerCase();
  const updates = [];

  if (/xfinity|comcast|internet/i.test(lower) && /call|lower|negotiate/i.test(lower)) {
    const xf = state.bills.find((b) => b.id === 'b_xfinity');
    if (xf) {
      xf.negotiated = true;
      xf.amount = 55.0;
      updates.push({
        logo: './brand-logos/xfinity.png',
        title: 'Called Xfinity · Saved $30/mo',
        sub: '4m 12s · $85 -> $55/mo (12 mo)',
        undoType: null,
        listenTranscript: 'Xfinity loyalty specialist applied $55/mo 12-month fiber promo (down from $85/mo) with zero contract extension penalty.',
      });
    }
  }

  if (/hulu/i.test(lower) && /block|cancel|cut|stop/i.test(lower)) {
    const hulu = state.bills.find((b) => b.id === 'b_hulu');
    if (hulu && !hulu.blocked) {
      hulu.blocked = true;
      updates.push({
        logo: './brand-logos/hulu.png',
        title: 'Blocked Hulu ($18.99/mo)',
        sub: 'Amex ...4018 · Saves $228/yr',
        undoType: 'unblock_hulu',
      });
    }
  }

  if (/playmetrics|gamechanger|teamsnap|sport|schedule/i.test(lower)) {
    if (!state.connectedSports.includes('playmetrics')) state.connectedSports.push('playmetrics');
    if (!state.connectedSports.includes('gamechanger')) state.connectedSports.push('gamechanger');
    updates.push({
      logo: './brand-logos/playmetrics.png',
      title: "Synced kids' sports schedules",
      sub: 'PlayMetrics & GameChanger · No email',
      undoType: null,
    });
  }

  const grocMatch = lower.match(/grocer\w*.*?\$\s*([\d,]+)/i) || lower.match(/\$\s*([\d,]+).*?grocer/i);
  if (grocMatch) {
    const nextCap = Math.round(Number(grocMatch[1].replace(/,/g, '')));
    const groc = state.categories.find((c) => c.key === 'groceries');
    if (groc && Number.isFinite(nextCap) && nextCap > 0) {
      const prevCap = groc.cap;
      groc.cap = nextCap;
      updates.push({
        title: `Groceries cap -> ${fmt(nextCap)}`,
        sub: `Updated from ${fmt(prevCap)}/mo`,
        undoType: 'restore_groc',
        prevCap,
      });
    }
  }

  const amtMatch = q.match(/\$\s*([\d,]+(?:\.\d{1,2})?)/);
  if (!updates.length && amtMatch && /afford|buy|pass|cleat|spend|trip/i.test(lower)) {
    const amt = Number(amtMatch[1].replace(/,/g, ''));
    const cushionLeft = state.checking - state.floor - amt;
    updates.push({
      title: cushionLeft >= 0 ? `Yes: ${fmt(amt)} fits your guardrails` : `Hold: ${fmt(amt)} breaches floor`,
      sub: `Leaves ${fmt(Math.max(0, cushionLeft))} above your ${fmt(state.floor)} safety floor.`,
      undoType: null,
    });
  }

  if (!updates.length) {
    const s = computeSummary();
    updates.push({
      title: `${fmt(Math.abs(s.underPace))} ${s.underPace >= 0 ? 'under' : 'over'} December pace`,
      sub: `${fmt(state.checking)} checking cash · ~$${s.potentialSavings.toFixed(0)}/mo ready for Penny to save.`,
      undoType: null,
    });
  }

  state.appliedActions = updates;
  activeTab = 'penny';
  renderApp();
}

function ingestCsvText(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return 0;
  const headers = lines[0].toLowerCase().split(',');
  const descIdx = headers.findIndex((h) => /merchant|description|name|payee/.test(h));
  const amtIdx = headers.findIndex((h) => /amount|debit|charge/.test(h));
  if (descIdx === -1 || amtIdx === -1) return 0;

  let count = 0;
  let groc = 0;
  let kids = 0;
  let dining = 0;

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',');
    const raw = Number.parseFloat((cols[amtIdx] || '').replace(/[$,]/g, ''));
    if (!Number.isFinite(raw) || raw === 0) continue;
    const spend = Math.abs(raw);
    const d = cols[descIdx] || 'Merchant';
    count++;
    if (/costco|trader|whole foods|safeway|kroger|grocery|target/i.test(d)) groc += spend;
    else if (/soccer|nike|adidas|rei|old navy|school|futsal|playmetrics/i.test(d)) kids += spend;
    else if (/doordash|uber|cafe|pizza|coffee|restaurant/i.test(d)) dining += spend;

    const sub = CANCEL_URLS.find((c) => c.rx.test(d));
    if (sub && !state.bills.some((b) => b.name === sub.name)) {
      state.bills.push({
        id: 'b_' + Date.now() + '_' + count,
        day: '15th',
        name: sub.name,
        logo: sub.logo,
        rail: 'Imported CSV',
        cardKey: 'amex',
        amount: Number(spend.toFixed(2)),
        prevAmount: Number(spend.toFixed(2)),
        unusedDays: 30,
        paid: false,
        watchlist: true,
        blocked: false,
        url: sub.url,
      });
    }
  }

  if (groc > 0) state.categories.find((c) => c.key === 'groceries').spent = Math.round(groc);
  if (kids > 0) state.categories.find((c) => c.key === 'kids').spent = Math.round(kids);
  if (dining > 0) state.categories.find((c) => c.key === 'dining').spent = Math.round(dining);
  return count;
}

function ingestIcsText(text) {
  const blocks = text.split('BEGIN:VEVENT').slice(1);
  let added = 0;
  for (const blk of blocks.slice(0, 12)) {
    const sum = (blk.match(/^SUMMARY(?:;[^:]*)?:(.*)$/mi)?.[1] || '').trim();
    const dt = (blk.match(/^DTSTART(?:;[^:]*)?:(.*)$/mi)?.[1] || '').trim();
    if (!sum || dt.length < 8) continue;
    state.events.unshift({
      title: sum,
      date: `${dt.slice(0, 4)}-${dt.slice(4, 6)}-${dt.slice(6, 8)}`,
      time: dt.includes('T') && dt.length >= 13 ? `${dt.slice(9, 11)}:${dt.slice(11, 13)}` : 'All day',
      loc: 'Direct .ics feed',
      overlap: false,
    });
    added++;
  }
  return added;
}

// Web Crypto AES-256-GCM (.pennyvault)
async function deriveAesKey(passphrase, saltBytes) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: saltBytes, iterations: 250000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}
const toB64 = (u8) => btoa(String.fromCharCode(...u8));
const fromB64 = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

function openVaultPassSheet(fileToUnlock = null) {
  const backdrop = document.getElementById('ios-sheet-backdrop');
  const content = document.getElementById('ios-sheet-content');
  if (!backdrop || !content) return;
  content.innerHTML = `
    <div class="ios-sheet-grabber"></div>
    <div class="ios-row-between">
      <strong>${fileToUnlock ? 'Unlock .pennyvault' : 'Save Encrypted .pennyvault'}</strong>
      <button type="button" class="mobile-util-btn" data-action="close-sheet">Close</button>
    </div>
    <p style="margin:0; font-size:0.78rem; color:var(--ios-ink-secondary);">
      Encrypted 100% on-device with Web Crypto PBKDF2-SHA256 + AES-256-GCM for iCloud Drive or Files.
    </p>
    <form id="vault-pass-form" style="display:flex; flex-direction:column; gap:10px;">
      <input
        id="vault-pass-input"
        type="password"
        minlength="8"
        placeholder="Enter 8+ character passphrase"
        required
        style="padding:12px 14px; border-radius:12px; border:1px solid var(--ios-border); font-size:0.9rem;"
      />
      <button type="submit" class="ios-primary-capsule">
        ${fileToUnlock ? 'Decrypt & Restore' : 'Encrypt & Download .pennyvault'}
      </button>
      <div id="vault-pass-err" style="font-size:0.76rem; color:var(--ios-coral);"></div>
    </form>
  `;
  backdrop.hidden = false;

  document.getElementById('vault-pass-form')?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const pass = document.getElementById('vault-pass-input').value;
    try {
      if (!fileToUnlock) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveAesKey(pass, salt);
        const pt = new TextEncoder().encode(JSON.stringify(state));
        const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, pt));
        const blob = new Blob([JSON.stringify({ v: 2, alg: 'AES-256-GCM', salt: toB64(salt), iv: toB64(iv), ct: toB64(ct) })], {
          type: 'application/json',
        });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `penny-${new Date().toISOString().slice(0, 10)}.pennyvault`;
        a.click();
        URL.revokeObjectURL(a.href);
      } else {
        const raw = JSON.parse(await fileToUnlock.text());
        const key = await deriveAesKey(pass, fromB64(raw.salt));
        const ptBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(raw.iv) }, key, fromB64(raw.ct));
        state = { ...structuredClone(DEFAULT_STATE), ...JSON.parse(new TextDecoder().decode(ptBuf)) };
      }
      backdrop.hidden = true;
      renderApp();
    } catch {
      document.getElementById('vault-pass-err').textContent = 'Invalid passphrase or vault file.';
    }
  });
}

function startLocalVoiceDictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    activeTab = 'penny';
    renderApp();
    const lbl = document.getElementById('voice-status-label');
    if (lbl) lbl.textContent = 'Hex Voice · Type or press Hex dictation hotkey';
    document.getElementById('penny-talk-input')?.focus();
    return;
  }
  activeTab = 'penny';
  renderApp();
  const lbl = document.getElementById('voice-status-label');
  if (lbl) lbl.textContent = 'Listening locally on device...';
  const rec = new SR();
  rec.lang = 'en-US';
  rec.interimResults = false;
  rec.onresult = (ev) => {
    const transcript = ev.results?.[0]?.[0]?.transcript || '';
    if (transcript) executeNaturalPrompt(transcript);
  };
  rec.onerror = () => {
    if (lbl) lbl.textContent = 'Hex Local Voice · Tap to retry';
  };
  rec.start();
}

function renderApp() {
  const root = document.getElementById('ios-screen-root');
  if (!root) return;

  if (activeTab === 'connect') root.innerHTML = renderConnectScreen();
  else if (activeTab === 'budget') root.innerHTML = renderBudgetScreen();
  else if (activeTab === 'bills') root.innerHTML = renderBillsScreen();
  else if (activeTab === 'penny') root.innerHTML = renderPennyTalkScreen();
  else if (activeTab === 'family') root.innerHTML = renderFamilyScreen();
  else root.innerHTML = renderHomeScreen();

  for (const btn of document.querySelectorAll('#ios-bottom-dock [data-tab]')) {
    btn.setAttribute('aria-selected', String(btn.getAttribute('data-tab') === activeTab));
  }

  document.getElementById('home-quick-ask')?.addEventListener('submit', (e) => {
    e.preventDefault();
    executeNaturalPrompt(document.getElementById('home-ask-input')?.value || '');
  });

  document.getElementById('penny-talk-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    executeNaturalPrompt(document.getElementById('penny-talk-input')?.value || '');
  });
}

async function handleUploadedFiles(files) {
  let tx = 0;
  let evs = 0;
  for (const f of files) {
    const txt = await f.text();
    if (f.name.toLowerCase().endsWith('.ics') || txt.includes('BEGIN:VCALENDAR')) evs += ingestIcsText(txt);
    else tx += ingestCsvText(txt);
  }
  state.lastPrompt = `Imported ${files.length} local file(s)`;
  state.appliedActions = [
    {
      title: `Parsed ${tx} transactions & ${evs} calendar events`,
      sub: '100% inside on-device memory · Zero cloud upload',
      undoType: null,
    },
  ];
  activeTab = tx > 0 ? 'budget' : evs > 0 ? 'family' : 'penny';
  renderApp();
}

document.getElementById('data-file-input')?.addEventListener('change', (e) => {
  if (e.target.files?.length) handleUploadedFiles(e.target.files);
});
document.getElementById('btn-open-connect')?.addEventListener('click', () => {
  activeTab = 'connect';
  renderApp();
});
document.getElementById('btn-export-vault')?.addEventListener('click', () => openVaultPassSheet(null));
document.getElementById('vault-file-input')?.addEventListener('change', (e) => {
  const f = e.target.files?.[0];
  if (f) openVaultPassSheet(f);
  e.target.value = '';
});

document.addEventListener('click', async (e) => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;

  const dockTab = target.closest('#ios-bottom-dock [data-tab]');
  if (dockTab) {
    activeTab = dockTab.getAttribute('data-tab') || 'home';
    renderApp();
    return;
  }

  const promptBtn = target.closest('[data-prompt]');
  if (promptBtn) {
    executeNaturalPrompt(promptBtn.getAttribute('data-prompt') || '');
    return;
  }

  const actEl = target.closest('[data-action]');
  if (!actEl) return;
  const act = actEl.getAttribute('data-action');

  if (act === 'go-tab') {
    activeTab = actEl.getAttribute('data-target') || 'home';
    renderApp();
  } else if (act === 'open-connect') {
    activeTab = 'connect';
    renderApp();
  } else if (act === 'connect-mcp') {
    const mcpId = actEl.getAttribute('data-mcp') || 'quicken';
    state.connectedMcp = mcpId;
    if (mcpId === 'quicken') {
      try {
        const res = await fetch('/api/quicken-mcp/oauth-start', { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          if (data.authorizeUrl) {
            location.href = data.authorizeUrl;
            return;
          }
        }
      } catch {}
    }
    const mcpInfo = FINANCIAL_MCPS.find((m) => m.id === mcpId);
    state.lastPrompt = `Connected ${mcpInfo?.name || mcpId} MCP`;
    state.appliedActions = [
      {
        logo: mcpInfo?.logo,
        title: `${mcpInfo?.name || 'Financial'} MCP Ready`,
        sub: 'Direct OAuth 2.1 · Zero Plaid keys or stored passwords',
        undoType: null,
      },
    ];
    activeTab = 'home';
    renderApp();
  } else if (act === 'toggle-sports') {
    const spId = actEl.getAttribute('data-sports');
    const sp = SPORTS_CONNECTORS.find((x) => x.id === spId);
    if (!sp) return;
    if (state.connectedSports.includes(spId)) {
      state.connectedSports = state.connectedSports.filter((x) => x !== spId);
    } else {
      state.connectedSports.push(spId);
      for (const ev of sp.sampleEvents) {
        if (!state.events.some((x) => x.title === ev.title)) state.events.unshift(ev);
      }
    }
    renderApp();
  } else if (act === 'open-bill-sheet') {
    openBillSheet(actEl.getAttribute('data-bill') || 'b_hulu');
  } else if (act === 'open-call-approval') {
    openCallApprovalSheet(actEl.getAttribute('data-bill') || 'b_xfinity', actEl.getAttribute('data-mode') || 'negotiate_rate');
  } else if (act === 'confirm-penny-call') {
    await confirmAndRunPennyCall(actEl.getAttribute('data-bill') || 'b_xfinity', actEl.getAttribute('data-mode') || 'negotiate_rate');
  } else if (act === 'listen-call') {
    const idx = Number(actEl.getAttribute('data-idx'));
    openTranscriptSheet(state.appliedActions[idx]);
  } else if (act === 'close-sheet') {
    document.getElementById('ios-sheet-backdrop').hidden = true;
  } else if (act === 'toggle-bill-block') {
    const billId = actEl.getAttribute('data-bill');
    const bill = state.bills.find((b) => b.id === billId);
    if (bill) {
      bill.blocked = !bill.blocked;
      openBillSheet(bill.id);
      renderApp();
    }
  } else if (act === 'mark-reviewed') {
    for (const q of state.quickReview) q.reviewed = true;
    renderApp();
  } else if (act === 'edit-checking') {
    const next = prompt('Update Checking Cash ($):', String(state.checking));
    if (next !== null && Number.isFinite(Number(next))) {
      state.checking = Math.max(0, Math.round(Number(next)));
      renderApp();
    }
  } else if (act === 'set-period') {
    state.budgetPeriod = actEl.getAttribute('data-period') || 'monthly';
    renderApp();
  } else if (act === 'edit-cat-cap') {
    const key = actEl.getAttribute('data-cat');
    const cat = state.categories.find((c) => c.key === key);
    if (cat) {
      const next = prompt(`Monthly budget ($) for ${cat.label}:`, String(cat.cap));
      if (next !== null && Number.isFinite(Number(next)) && Number(next) >= 0) {
        cat.cap = Math.round(Number(next));
        renderApp();
      }
    }
  } else if (act === 'filter-bills') {
    state.billFilter = actEl.getAttribute('data-filter') || 'all';
    renderApp();
  } else if (act === 'voice-dictate') {
    startLocalVoiceDictation();
  } else if (act === 'run-demo-voice') {
    executeNaturalPrompt("Call Xfinity to lower our bill, block Hulu, and sync kids' PlayMetrics + GameChanger schedules.");
  } else if (act === 'undo-item') {
    const idx = Number(actEl.getAttribute('data-idx'));
    const item = state.appliedActions[idx];
    if (item?.undoType === 'unblock_hulu') {
      const h = state.bills.find((b) => b.id === 'b_hulu');
      if (h) h.blocked = false;
    } else if (item?.undoType === 'restore_groc' && item.prevCap) {
      const g = state.categories.find((c) => c.key === 'groceries');
      if (g) g.cap = item.prevCap;
    }
    state.appliedActions.splice(idx, 1);
    renderApp();
  } else if (act === 'share-partner') {
    const s = computeSummary();
    const subj = `Penny Family Update: ${fmt(state.checking)} Cash (${fmt(Math.abs(s.underPace))} ${s.underPace >= 0 ? 'Under' : 'Over'} Pace)`;
    const body = [
      'Hi,',
      '',
      'Quick Penny household summary:',
      `1. Cash Cushion: ${fmt(state.checking)} checking (${fmt(state.checking - state.floor)} above our ${fmt(state.floor)} floor).`,
      `2. December Spend: ${fmt(s.totalSpent)} / ${fmt(s.totalCap)} (${s.usedPct}% used).`,
      `3. Recent Actions: ${state.appliedActions.map((a) => a.title).join('; ')}.`,
      '',
      '- Penny (Private On-Device Family CFO)',
    ].join('\n');
    location.href = `mailto:${encodeURIComponent(state.partnerEmail)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  } else if (act === 'toggle-return') {
    const r = state.returns.find((x) => x.id === actEl.getAttribute('data-ret'));
    if (r) r.reminded = !r.reminded;
    renderApp();
  }
});

renderApp();

if (params.get('call') === 'hulu') {
  openBillSheet('b_hulu');
}
