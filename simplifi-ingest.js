// Zero-dependency Quicken Simplifi RFC-4180 CSV Hydration Engine (100% On-Device)
// Parses real Quicken Simplifi exports ("Date, Account, Payee, Category, Exclusion, Amount")
// including quoted dates ("Dec 14, 2026") and quoted currency ("-$1,245.50").

export const SIMPLIFI_STORAGE_KEY = 'penny_simplifi_hydrated_v1';

const MONTH_MAP = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const KNOWN_RECURRING = [
  { rx: /xfinity|comcast|spectrum|cox|att fiber|at&t internet|frontier|quantum fiber/i, name: 'Home Fiber / Internet', logo: './brand-logos/xfinity.png', url: 'https://www.xfinity.com', negotiable: true, targetDrop: 30 },
  { rx: /verizon|t-mobile|tmobile|at&t wireless|att mobility|mint mobile/i, name: 'Wireless Family Plan', logo: './brand-logos/verizon.png', url: 'https://www.verizon.com', negotiable: true, targetDrop: 25 },
  { rx: /hulu/i, name: 'Hulu', logo: './brand-logos/hulu.png', url: 'https://secure.hulu.com/account', negotiable: false, targetDrop: 19 },
  { rx: /netflix/i, name: 'Netflix', logo: './brand-logos/hulu.png', url: 'https://www.netflix.com/cancelplan', negotiable: false, targetDrop: 23 },
  { rx: /youtube tv|youtubetv|disney\+|disney plus|max\.com|hbo|peacock|paramount/i, name: 'Streaming Bundle', logo: './brand-logos/hulu.png', url: 'https://tv.youtube.com', negotiable: false, targetDrop: 18 },
  { rx: /apple\.com\/bill|icloud|itunes|app store/i, name: 'Apple / iCloud+ Family', logo: './brand-logos/apple-icloud.png', url: 'https://apps.apple.com/account/subscriptions', negotiable: false, targetDrop: 10 },
  { rx: /pge|pacific gas|portland general|coned|duke energy|sce|edison|electric|water|nw natural/i, name: 'Electric & Utilities', logo: './brand-logos/pge.png', url: '', negotiable: false, targetDrop: 0 },
  { rx: /state farm|geico|progressive|allstate|usaa|liberty mutual/i, name: 'Auto & Home Insurance', logo: './brand-logos/state-farm.png', url: '', negotiable: true, targetDrop: 22 },
];

const TRANSFER_CATEGORY_RX = /^(transfer|transfers|credit card payment|payment\/credit|balance adjustment|investments|securities)/i;
const TRANSFER_PAYEE_RX = /(credit card autopay|autopay payment|payment thank you|online transfer|transfer from|transfer to|fid bkg svc|moneyline|zelle to self|apple card payment)/i;

export function parseCsvRows(rawText) {
  const text = String(rawText || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1;
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some((cell) => cell.length > 0)) rows.push(row);
  return rows;
}

export function parseFlexibleDate(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;

  // Quicken Simplifi format: "Dec 14, 2026" or "Jun 3, 2026"
  const m1 = s.match(/^([A-Za-z]{3})[a-z]*\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m1) {
    const mon = MONTH_MAP[m1[1].toLowerCase()];
    if (mon !== undefined) {
      return new Date(Date.UTC(Number(m1[3]), mon, Number(m1[2])));
    }
  }

  // ISO format: "2026-12-14"
  const m2 = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m2) {
    return new Date(Date.UTC(Number(m2[1]), Number(m2[2]) - 1, Number(m2[3])));
  }

  // US slash format: "12/14/2026" or "12/14/26"
  const m3 = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
  if (m3) {
    const yr = m3[3].length === 2 ? 2000 + Number(m3[3]) : Number(m3[3]);
    return new Date(Date.UTC(yr, Number(m3[1]) - 1, Number(m3[2])));
  }

  const fallback = new Date(s);
  return Number.isNaN(fallback.getTime()) ? null : fallback;
}

export function parseCurrencyAmount(raw) {
  const s = String(raw || '').trim();
  if (!s) return NaN;
  const parenNeg = /^\(.*\)$/.test(s);
  const cleaned = s.replace(/[$,()\s]/g, '');
  const val = Number.parseFloat(cleaned);
  if (!Number.isFinite(val)) return NaN;
  return parenNeg ? -Math.abs(val) : val;
}

function classifyCategory(categoryRaw, payeeRaw) {
  const cat = String(categoryRaw || '').toLowerCase();
  const payee = String(payeeRaw || '').toLowerCase();
  const combined = `${cat} ${payee}`;

  if (/mortgage|rent|hoa|electric|utility|utilities|water|gas & electric|home|property tax|pge|xfinity|comcast|verizon|internet|phone|insurance|state farm/.test(combined)) {
    return 'home';
  }
  if (/grocer|supermarket|costco|trader joe|whole foods|safeway|kroger|fred meyer|aldi|publix|sprouts|heb/.test(combined)) {
    return 'groceries';
  }
  if (/kid|child|school|tuition|daycare|camp|sport|soccer|baseball|futsal|playmetrics|teamsnap|gamechanger|pediatric|old navy|carter|rei/.test(combined)) {
    return 'kids';
  }
  if (/dining|restaurant|coffee|cafe|fast food|doordash|ubereats|grubhub|starbucks|chipotle|pizza|bakery/.test(combined)) {
    return 'dining';
  }
  if (/auto|car|fuel|gasoline|chevron|shell|arco|76|parking|toll|tesla supercharger|service & parts/.test(combined)) {
    return 'cars';
  }
  if (/subscription|streaming|software|hulu|netflix|spotify|apple\.com\/bill|icloud|youtube|disney|nytimes|peloton|gym/.test(combined)) {
    return 'subs';
  }
  return 'fun';
}

function roundTo50(n, min = 150) {
  return Math.max(min, Math.ceil(n / 50) * 50);
}

function ordinalDay(dayNum) {
  const d = Math.max(1, Math.min(31, Number(dayNum) || 15));
  if (d >= 11 && d <= 13) return `${d}th`;
  switch (d % 10) {
    case 1:
      return `${d}st`;
    case 2:
      return `${d}nd`;
    case 3:
      return `${d}rd`;
    default:
      return `${d}th`;
  }
}

export function hydrateFromSimplifiCsv(rawCsvText) {
  const rows = parseCsvRows(rawCsvText);
  if (rows.length < 2) {
    throw new Error('CSV file needs a header row and at least one transaction row.');
  }

  // Locate header row (Quicken Simplifi exports sometimes include a title/blank line above Date,Account,Payee...)
  let headerRowIdx = 0;
  for (let i = 0; i < Math.min(6, rows.length); i++) {
    const joined = rows[i].join(' ').toLowerCase();
    if (/payee|merchant|description/.test(joined) && /amount|debit|charge/.test(joined)) {
      headerRowIdx = i;
      break;
    }
  }

  const headers = rows[headerRowIdx].map((h) => h.toLowerCase().trim());
  const dateIdx = headers.findIndex((h) => /^date|posted|transaction date/.test(h));
  const accountIdx = headers.findIndex((h) => /^account/.test(h));
  const payeeIdx = headers.findIndex((h) => /payee|merchant|description|name/.test(h));
  const catIdx = headers.findIndex((h) => /category/.test(h));
  const exclIdx = headers.findIndex((h) => /exclusion|exclude/.test(h));
  const amtIdx = headers.findIndex((h) => /^amount|debit|charge/.test(h));

  if (payeeIdx === -1 || amtIdx === -1) {
    throw new Error('Could not find Payee/Merchant and Amount columns. Export Transactions -> CSV from Quicken Simplifi.');
  }

  const parsedTx = [];
  const accountsSet = new Set();
  let rawNegativeCount = 0;
  let rawPositiveCount = 0;

  for (let i = headerRowIdx + 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r || r.length <= Math.max(payeeIdx, amtIdx)) continue;
    const amt = parseCurrencyAmount(r[amtIdx]);
    if (!Number.isFinite(amt) || amt === 0) continue;

    const excl = exclIdx >= 0 ? String(r[exclIdx] || '').toLowerCase().trim() : '';
    if (excl === 'yes' || excl === 'true' || excl === '1' || excl === 'excluded') continue;

    const payee = String(r[payeeIdx] || '').trim();
    const category = catIdx >= 0 ? String(r[catIdx] || '').trim() : '';
    const account = accountIdx >= 0 ? String(r[accountIdx] || 'Simplifi Account').trim() : 'Simplifi Account';
    if (!payee) continue;

    if (TRANSFER_CATEGORY_RX.test(category) || TRANSFER_PAYEE_RX.test(payee)) continue;

    const dt = dateIdx >= 0 ? parseFlexibleDate(r[dateIdx]) : null;
    if (amt < 0) rawNegativeCount += 1;
    if (amt > 0) rawPositiveCount += 1;
    if (account) accountsSet.add(account);

    parsedTx.push({
      date: dt || new Date(),
      payee,
      category,
      account,
      rawAmount: amt,
    });
  }

  if (parsedTx.length === 0) {
    throw new Error('No non-transfer transactions found in CSV.');
  }

  // Quicken Simplifi uses negative numbers for spending and positive for income.
  // Single-sign credit card CSVs sometimes use positive numbers for charges (0 negative rows).
  const hasSignedExpenses = rawNegativeCount > 0;

  parsedTx.sort((a, b) => b.date.getTime() - a.date.getTime());
  const latestDate = parsedTx[0].date;
  const latestMonthKey = `${latestDate.getUTCFullYear()}-${String(latestDate.getUTCMonth() + 1).padStart(2, '0')}`;
  const cutoff30d = latestDate.getTime() - 31 * 86_400_000;

  // Group monthly totals for 4-month Cash In vs. Burn bars
  const monthBuckets = new Map();
  const catSpend30d = { home: 0, groceries: 0, kids: 0, dining: 0, cars: 0, subs: 0, fun: 0 };
  const catSpendAll = { home: 0, groceries: 0, kids: 0, dining: 0, cars: 0, subs: 0, fun: 0 };
  const payeeHistory = new Map();
  const recentReview = [];

  for (const tx of parsedTx) {
    const mk = `${tx.date.getUTCFullYear()}-${String(tx.date.getUTCMonth() + 1).padStart(2, '0')}`;
    if (!monthBuckets.has(mk)) {
      monthBuckets.set(mk, {
        monthKey: mk,
        label: SHORT_MONTHS[tx.date.getUTCMonth()],
        income: 0,
        burn: 0,
      });
    }
    const mb = monthBuckets.get(mk);

    const isExpense = hasSignedExpenses ? tx.rawAmount < 0 : !/income|payroll|paycheck|direct dep|refund/i.test(`${tx.category} ${tx.payee}`);
    const absAmt = Math.abs(tx.rawAmount);

    if (!isExpense) {
      if (!/refund|return/i.test(tx.category)) {
        mb.income += absAmt;
      }
      continue;
    }

    mb.burn += absAmt;
    const bucketKey = classifyCategory(tx.category, tx.payee);
    catSpendAll[bucketKey] += absAmt;

    const inActiveWindow = mk === latestMonthKey || tx.date.getTime() >= cutoff30d;
    if (inActiveWindow) {
      catSpend30d[bucketKey] += absAmt;
      if (recentReview.length < 3 && absAmt >= 35) {
        recentReview.push({
          id: `qr_${recentReview.length + 1}`,
          merchant: tx.payee.slice(0, 28),
          meta: `${SHORT_MONTHS[tx.date.getUTCMonth()]} ${tx.date.getUTCDate()} · ${tx.category || 'Simplifi'}`,
          amount: Number(absAmt.toFixed(2)),
          reviewed: false,
          logo: './brand-logos/quicken-simplifi.png',
        });
      }
    }

    const normPayee = tx.payee
      .toLowerCase()
      .replace(/\d{3,}/g, '')
      .replace(/[^a-z0-9\s&+.'-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (normPayee.length >= 3) {
      if (!payeeHistory.has(normPayee)) {
        payeeHistory.set(normPayee, { displayPayee: tx.payee, account: tx.account, category: tx.category, charges: [] });
      }
      payeeHistory.get(normPayee).charges.push({
        date: tx.date,
        monthKey: mk,
        amount: Number(absAmt.toFixed(2)),
      });
    }
  }

  const sortedMonths = Array.from(monthBuckets.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey));
  const numMonths = Math.max(1, sortedMonths.length);
  const last4Months = sortedMonths.slice(-4);

  const avgIncome =
    sortedMonths.reduce((s, m) => s + m.income, 0) / numMonths ||
    Math.round(sortedMonths.reduce((s, m) => s + m.burn, 0) / numMonths * 1.22);

  // Build hydrated 7 categories
  const baseCatDefs = [
    { key: 'home', label: 'Home & Utilities', icon: 'H', bg: '#e6f4ee', fg: '#196b52', color: '#196b52' },
    { key: 'groceries', label: 'Groceries', icon: 'G', bg: '#ebf3fd', fg: '#2a72d6', color: '#2a72d6' },
    { key: 'kids', label: 'Kids & School', icon: 'K', bg: '#e8f6f8', fg: '#1791a6', color: '#1791a6' },
    { key: 'dining', label: 'Dining Out', icon: 'D', bg: '#fdecef', fg: '#d63b48', color: '#d63b48' },
    { key: 'cars', label: 'Cars & Gas', icon: 'C', bg: '#fef5e7', fg: '#c97a12', color: '#c97a12' },
    { key: 'subs', label: 'Subscriptions', icon: 'S', bg: '#f2efff', fg: '#7c5cff', color: '#7c5cff' },
    { key: 'fun', label: 'Family Fun', icon: 'F', bg: '#e6f4ee', fg: '#196b52', color: '#196b52' },
  ];

  const categories = baseCatDefs.map((def) => {
    const activeSpent = Math.round(catSpend30d[def.key]);
    const avgMonthly = catSpendAll[def.key] / numMonths;
    const cap = roundTo50(Math.max(activeSpent * 1.08, avgMonthly * 1.12, 150));
    return { ...def, spent: activeSpent, cap };
  });

  // Detect recurring bills, subscriptions, and price creep across months
  const detectedBills = [];
  for (const [, entry] of payeeHistory.entries()) {
    const distinctMonths = new Set(entry.charges.map((c) => c.monthKey));
    const known = KNOWN_RECURRING.find((k) => k.rx.test(`${entry.displayPayee} ${entry.category}`));
    const isSubCat = /subscription|streaming|internet|cable|phone|wireless|utility|utilities|insurance|membership/i.test(
      entry.category
    );

    if (!known && !isSubCat && distinctMonths.size < 2) continue;
    // Skip high-frequency everyday retail like grocery/coffee stores unless explicitly a subscription
    if (!known && !isSubCat && entry.charges.length > distinctMonths.size * 2.2) continue;

    const sortedCharges = entry.charges.slice().sort((a, b) => b.date.getTime() - a.date.getTime());
    const latest = sortedCharges[0];
    if (latest.amount < 4 || latest.amount > 2500) continue;

    const older = sortedCharges.find((c) => c.monthKey !== latest.monthKey) || latest;
    const priceCreep = Number((latest.amount - older.amount).toFixed(2));
    const hasHike = priceCreep >= 1.5;

    const isEssentialUtilityOrHousing =
      /mortgage|rent|hoa|electric|pge|pacific gas|portland general|coned|edison|water|sewer|trash|nw natural|tax|tuition|daycare|childcare|medical/i.test(
        `${entry.displayPayee} ${entry.category}`
      );

    const isActionableSub =
      !isEssentialUtilityOrHousing &&
      (Boolean(known?.negotiable) ||
        hasHike ||
        /subscription|streaming|hulu|netflix|youtube|disney|spotify|peloton|gym|apple\.com\/bill|nytimes/i.test(
          `${entry.displayPayee} ${entry.category}`
        ));

    const targetDrop = known?.targetDrop
      ? known.targetDrop
      : hasHike
        ? Math.max(5, Math.round(priceCreep))
        : isActionableSub
          ? Math.round(latest.amount)
          : 0;

    detectedBills.push({
      id: `b_sim_${detectedBills.length + 1}`,
      day: ordinalDay(latest.date.getUTCDate()),
      name: known ? `${entry.displayPayee.slice(0, 24)}` : entry.displayPayee.slice(0, 24),
      logo: known?.logo || './brand-logos/quicken-simplifi.png',
      rail: entry.account.slice(0, 22),
      cardKey: /apple/i.test(entry.account) ? 'apple' : /amex|chase|visa|master|card/i.test(entry.account) ? 'amex' : 'checking',
      amount: latest.amount,
      prevAmount: older.amount,
      priceHike: hasHike ? priceCreep : 0,
      negotiable: Boolean(known?.negotiable),
      negotiatedTarget: known?.negotiable ? Math.max(25, Math.round(latest.amount - targetDrop)) : latest.amount,
      potentialMonthlySave: isActionableSub ? Math.min(latest.amount, Math.max(targetDrop, hasHike ? priceCreep : 0)) : 0,
      unusedDays: !known?.negotiable && isActionableSub ? 34 : 0,
      paid: latest.date.getUTCDate() <= 18,
      watchlist: isActionableSub,
      negotiated: false,
      blocked: false,
      calledCancel: false,
      url: known?.url || '',
    });
  }

  detectedBills.sort((a, b) => Number(b.watchlist) - Number(a.watchlist) || b.potentialMonthlySave - a.potentialMonthlySave || b.amount - a.amount);
  const topBills = detectedBills.slice(0, 8);
  const watchlistBills = topBills.filter((b) => b.watchlist);
  const monthlySavingsFound = Math.round(
    watchlistBills.reduce((s, b) => s + (b.negotiable ? b.amount - b.negotiatedTarget : b.amount), 0)
  );
  const priceHikesCount = topBills.filter((b) => b.priceHike > 0).length;
  const latestMonthLabel = SHORT_MONTHS[latestDate.getUTCMonth()];

  return {
    source: 'quicken_simplifi_csv',
    importedAt: new Date().toISOString(),
    stats: {
      transactionCount: parsedTx.length,
      accountCount: Math.max(1, accountsSet.size),
      accounts: Array.from(accountsSet).slice(0, 6),
      monthsCovered: numMonths,
      latestMonthLabel,
      recurringCount: topBills.length,
      watchlistCount: watchlistBills.length,
      priceHikesCount,
      monthlySavingsFound,
      annualSavingsFound: monthlySavingsFound * 12,
    },
    income: Math.round(avgIncome),
    categories,
    bills: topBills,
    quickReview: recentReview,
    monthlyHistory: last4Months.map((m) => ({
      label: m.label,
      income: Math.round(m.income || avgIncome),
      burn: Math.round(m.burn),
    })),
  };
}

export function saveSimplifiHydration(hydrated) {
  try {
    localStorage.setItem(SIMPLIFI_STORAGE_KEY, JSON.stringify(hydrated));
  } catch {}
}

export function loadSimplifiHydration() {
  try {
    const raw = localStorage.getItem(SIMPLIFI_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSimplifiHydration() {
  try {
    localStorage.removeItem(SIMPLIFI_STORAGE_KEY);
  } catch {}
}

// Zero-PII sample Quicken Simplifi 4-month export (uses Simplifi's exact quoted date & currency schema)
export const SAMPLE_SIMPLIFI_CSV = `Date,Account,Payee,Category,Exclusion,Amount
"Dec 21, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Dec 07, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Dec 19, 2026","Rewards Visa","Costco Wholesale","Groceries","No","-$248.60"
"Dec 15, 2026","Rewards Visa","Trader Joe's","Groceries","No","-$186.40"
"Dec 08, 2026","Rewards Visa","Whole Foods Market","Groceries","No","-$219.15"
"Dec 03, 2026","Rewards Visa","Safeway","Groceries","No","-$164.80"
"Dec 18, 2026","Family Checking","Xfinity Internet","Internet & Cable","No","-$89.00"
"Dec 14, 2026","Rewards Visa","Hulu Plus","Subscriptions","No","-$18.99"
"Dec 12, 2026","Rewards Visa","YouTube TV","Subscriptions","No","-$82.99"
"Dec 11, 2026","Apple Card","APPLE.COM/BILL ICLOUD","Subscriptions","No","-$9.99"
"Dec 20, 2026","Family Checking","Verizon Wireless","Phone","No","-$148.00"
"Dec 05, 2026","Family Checking","PGE Electric","Utilities","No","-$192.00"
"Dec 01, 2026","Family Checking","Home Mortgage","Mortgage & Rent","No","-$2,450.00"
"Dec 16, 2026","Rewards Visa","PlayMetrics Youth Soccer","Kids Activities","No","-$165.00"
"Dec 10, 2026","Rewards Visa","REI Kids Winter Gear","Kids Clothing","No","-$142.00"
"Dec 17, 2026","Rewards Visa","Chipotle Mexican Grill","Restaurants","No","-$54.20"
"Dec 09, 2026","Rewards Visa","Local Woodfired Pizza","Restaurants","No","-$78.50"
"Dec 13, 2026","Rewards Visa","Shell Oil","Gas & Fuel","No","-$64.30"
"Dec 15, 2026","Family Checking","Credit Card Autopay","Credit Card Payment","Yes","-$1,940.00"
"Nov 21, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Nov 07, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Nov 18, 2026","Family Checking","Xfinity Internet","Internet & Cable","No","-$65.00"
"Nov 14, 2026","Rewards Visa","Hulu Plus","Subscriptions","No","-$14.99"
"Nov 12, 2026","Rewards Visa","YouTube TV","Subscriptions","No","-$72.99"
"Nov 11, 2026","Apple Card","APPLE.COM/BILL ICLOUD","Subscriptions","No","-$9.99"
"Nov 20, 2026","Family Checking","Verizon Wireless","Phone","No","-$148.00"
"Nov 05, 2026","Family Checking","PGE Electric","Utilities","No","-$168.00"
"Nov 01, 2026","Family Checking","Home Mortgage","Mortgage & Rent","No","-$2,450.00"
"Nov 16, 2026","Rewards Visa","Costco Wholesale","Groceries","No","-$612.00"
"Nov 09, 2026","Rewards Visa","Trader Joe's","Groceries","No","-$418.00"
"Nov 19, 2026","Rewards Visa","PlayMetrics Youth Soccer","Kids Activities","No","-$165.00"
"Oct 21, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Oct 07, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Oct 18, 2026","Family Checking","Xfinity Internet","Internet & Cable","No","-$65.00"
"Oct 14, 2026","Rewards Visa","Hulu Plus","Subscriptions","No","-$14.99"
"Oct 12, 2026","Rewards Visa","YouTube TV","Subscriptions","No","-$72.99"
"Oct 20, 2026","Family Checking","Verizon Wireless","Phone","No","-$148.00"
"Oct 01, 2026","Family Checking","Home Mortgage","Mortgage & Rent","No","-$2,450.00"
"Oct 15, 2026","Rewards Visa","Costco Wholesale","Groceries","No","-$945.00"
"Sep 21, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Sep 07, 2026","Family Checking","Direct Deposit Payroll","Paycheck","No","$5,850.00"
"Sep 18, 2026","Family Checking","Xfinity Internet","Internet & Cable","No","-$65.00"
"Sep 14, 2026","Rewards Visa","Hulu Plus","Subscriptions","No","-$14.99"
"Sep 01, 2026","Family Checking","Home Mortgage","Mortgage & Rent","No","-$2,450.00"
"Sep 12, 2026","Rewards Visa","Costco Wholesale","Groceries","No","-$890.00"`;
