const { db } = require('../database/db');

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const THEME_BY_CATEGORY = {
  'Medicines': { bg1: '#E0F7F4', bg2: '#CCFBF1', accent: '#0D9488', dark: '#0F172A', shape: 'pills' },
  'Skin Care': { bg1: '#EFF6FF', bg2: '#DBEAFE', accent: '#0284C7', dark: '#0F172A', shape: 'tube' },
  'Vitamins & Supplements': { bg1: '#ECFDF5', bg2: '#D1FAE5', accent: '#059669', dark: '#064E3B', shape: 'bottle' },
  'Health Devices': { bg1: '#F0F9FF', bg2: '#E0F2FE', accent: '#0369A1', dark: '#0C4A6E', shape: 'device' },
  'Diabetes Care': { bg1: '#F0FDFA', bg2: '#CCFBF1', accent: '#0F766E', dark: '#134E4A', shape: 'device' },
  'Nutrition': { bg1: '#ECFDF5', bg2: '#DCFCE7', accent: '#16A34A', dark: '#14532D', shape: 'jar' },
  'Oral Care': { bg1: '#F0F9FF', bg2: '#DBEAFE', accent: '#2563EB', dark: '#1E3A8A', shape: 'tube' },
  'Personal Care': { bg1: '#F0FDFA', bg2: '#E0F2FE', accent: '#0891B2', dark: '#164E63', shape: 'bottle' },
  'Hair Care': { bg1: '#ECFDF5', bg2: '#D1FAE5', accent: '#0D9488', dark: '#134E4A', shape: 'bottle' },
  'Baby Care': { bg1: '#EFF6FF', bg2: '#E0F2FE', accent: '#0EA5E9', dark: '#0C4A6E', shape: 'bottle' },
  'First Aid': { bg1: '#FEF2F2', bg2: '#E0F2FE', accent: '#0D9488', dark: '#0F172A', shape: 'cross' },
  'Elderly Care': { bg1: '#F0FDFA', bg2: '#E2E8F0', accent: '#0F766E', dark: '#0F172A', shape: 'care' },
  'Home Healthcare': { bg1: '#EFF6FF', bg2: '#CCFBF1', accent: '#0284C7', dark: '#0F172A', shape: 'device' },
  'Wellness Products': { bg1: '#ECFDF5', bg2: '#D1FAE5', accent: '#10B981', dark: '#064E3B', shape: 'leaf' }
};

function renderShape(shape, accent) {
  switch (shape) {
    case 'pills':
      return `
        <rect x="108" y="66" width="104" height="128" rx="14" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <circle cx="136" cy="96" r="10" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2"/>
        <circle cx="184" cy="96" r="10" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2"/>
        <circle cx="136" cy="130" r="10" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2"/>
        <circle cx="184" cy="130" r="10" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2"/>
        <circle cx="136" cy="164" r="10" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2"/>
        <circle cx="184" cy="164" r="10" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2"/>
        <rect x="150" y="54" width="20" height="8" rx="4" fill="${accent}" opacity="0.4"/>
      `;
    case 'bottle':
      return `
        <rect x="136" y="56" width="48" height="18" rx="5" fill="${accent}"/>
        <rect x="114" y="76" width="92" height="120" rx="18" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <rect x="122" y="102" width="76" height="58" rx="8" fill="${accent}" opacity="0.14"/>
        <path d="M156 116 h8 v10 h10 v8 h-10 v10 h-8 v-10 h-10 v-8 h10 z" fill="${accent}"/>
      `;
    case 'tube':
      return `
        <path d="M126 62 h68 l-10 112 h-48 z" fill="#FFFFFF" stroke="${accent}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="142" y="174" width="36" height="18" rx="4" fill="${accent}"/>
        <rect x="135" y="96" width="50" height="44" rx="6" fill="${accent}" opacity="0.15"/>
        <circle cx="160" cy="118" r="12" fill="${accent}" opacity="0.85"/>
        <path d="M155 118 l4 4 l7 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      `;
    case 'device':
      return `
        <rect x="104" y="66" width="112" height="124" rx="20" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <rect x="120" y="84" width="80" height="48" rx="10" fill="#0F172A"/>
        <path d="M130 108 h14 l6 -12 l8 22 l7 -14 l6 4 h19" stroke="#2DD4BF" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="160" cy="160" r="14" fill="${accent}" opacity="0.18" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="160" cy="160" r="5" fill="${accent}"/>
      `;
    case 'jar':
      return `
        <rect x="116" y="60" width="88" height="20" rx="6" fill="${accent}"/>
        <rect x="108" y="80" width="104" height="114" rx="16" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <rect x="116" y="106" width="88" height="58" rx="8" fill="${accent}" opacity="0.16"/>
        <text x="160" y="140" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="14" fill="${accent}">NUTRITION</text>
      `;
    case 'cross':
      return `
        <rect x="100" y="72" width="120" height="116" rx="18" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <path d="M142 62 h36 v10 h-36 z" fill="${accent}"/>
        <path d="M152 104 h16 v18 h18 v16 h-18 v18 h-16 v-18 h-18 v-16 h18 z" fill="#EF4444"/>
      `;
    default:
      return `
        <circle cx="160" cy="128" r="58" fill="#FFFFFF" stroke="${accent}" stroke-width="3"/>
        <path d="M160 92 c22 14 28 42 0 70 c-28 -28 -22 -56 0 -70 z" fill="${accent}" opacity="0.22" stroke="${accent}" stroke-width="2.5"/>
        <path d="M155 118 h10 v10 h10 v10 h-10 v10 h-10 v-10 h-10 v-10 h10 z" fill="${accent}"/>
      `;
  }
}

exports.getProductSvg = (req, res) => {
  const slug = String(req.params.slug || '').replace(/\.svg$/i, '');
  const product = db.prepare('SELECT name, brand, category_name, prescription_required, product_type FROM products WHERE slug = ?').get(slug);

  const category = product?.category_name || 'Medicines';
  const theme = THEME_BY_CATEGORY[category] || THEME_BY_CATEGORY['Medicines'];
  const brandText = escapeXml((product?.brand || 'PILLPOINT').slice(0, 18));
  const titleText = escapeXml((product?.name || 'Healthcare Product').slice(0, 28));
  const rxBadge = product?.prescription_required
    ? `<rect x="234" y="18" width="68" height="24" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/><text x="268" y="34" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#92400E">Rx ONLY</text>`
    : `<rect x="228" y="18" width="74" height="24" rx="12" fill="#CCFBF1"/><text x="265" y="34" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#0F766E">PILLPOINT</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="260" viewBox="0 0 320 260">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${theme.bg1}"/>
      <stop offset="100%" stop-color="${theme.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="320" height="260" rx="20" fill="url(#bg)"/>
  <circle cx="52" cy="52" r="36" fill="#FFFFFF" opacity="0.4"/>
  <circle cx="280" cy="212" r="44" fill="#FFFFFF" opacity="0.35"/>
  <rect x="18" y="18" width="110" height="24" rx="12" fill="#FFFFFF" opacity="0.88"/>
  <text x="73" y="34" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700" fill="${theme.accent}">${escapeXml(category.slice(0, 16))}</text>
  ${rxBadge}
  ${renderShape(theme.shape, theme.accent)}
  <text x="160" y="222" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${theme.accent}">${brandText}</text>
  <text x="160" y="240" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="${theme.dark}">${titleText}</text>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(svg);
};

exports.getGenericAssetSvg = (req, res) => {
  const name = String(req.params.name || 'article').replace(/\.svg$/i, '');
  if (name === 'demo-rx') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="300" viewBox="0 0 420 300">
      <rect width="420" height="300" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <rect x="24" y="24" width="372" height="54" rx="10" fill="#E0F2FE"/>
      <text x="42" y="57" font-family="sans-serif" font-size="18" font-weight="700" fill="#0F172A">DEMO CLINIC PRESCRIPTION</text>
      <text x="42" y="110" font-family="sans-serif" font-size="14" font-weight="700" fill="#0D9488">Rx</text>
      <rect x="42" y="128" width="240" height="12" rx="6" fill="#CBD5E1"/>
      <rect x="42" y="152" width="190" height="12" rx="6" fill="#E2E8F0"/>
      <rect x="42" y="186" width="260" height="12" rx="6" fill="#CBD5E1"/>
      <rect x="42" y="210" width="170" height="12" rx="6" fill="#E2E8F0"/>
      <rect x="275" y="230" width="110" height="36" rx="18" fill="#CCFBF1"/>
      <text x="330" y="253" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#0F766E">DEMO SAMPLE</text>
    </svg>`;
    res.setHeader('Content-Type', 'image/svg+xml');
    return res.send(svg);
  }

  const label = escapeXml(name.replace('article-', '').toUpperCase());
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270" viewBox="0 0 480 270">
    <defs>
      <linearGradient id="ag" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E0F7F4"/>
        <stop offset="100%" stop-color="#DBEAFE"/>
      </linearGradient>
    </defs>
    <rect width="480" height="270" rx="18" fill="url(#ag)"/>
    <circle cx="380" cy="70" r="56" fill="#FFFFFF" opacity="0.45"/>
    <circle cx="96" cy="210" r="64" fill="#FFFFFF" opacity="0.35"/>
    <rect x="190" y="66" width="100" height="100" rx="28" fill="#FFFFFF" stroke="#0D9488" stroke-width="3"/>
    <path d="M232 94 h16 v16 h16 v16 h-16 v16 h-16 v-16 h-16 v-16 h16 z" fill="#0D9488"/>
    <rect x="150" y="192" width="180" height="32" rx="16" fill="#0F172A"/>
    <text x="240" y="213" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">PILLPOINT • ${label}</text>
  </svg>`;
  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(svg);
};
