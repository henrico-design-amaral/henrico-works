import sharp from 'sharp';

const COLORS = {
  root: '#17120E',
  surface: '#211A14',
  pearl: '#F2EFE9',
  pearlSoft: '#F8F4EE',
  sand: '#C9B89F',
  ink: '#17120E',
  muted: '#6C5D50',
};

const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (char) => ({
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  "'": '&apos;',
  '"': '&quot;',
}[char] ?? char));

export async function renderBrandIcon(size: number) {
  const radius = Math.round(size * 0.18);
  const fontSize = Math.round(size * 0.46);
  const baseline = Math.round(size * 0.69);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <rect width="${size}" height="${size}" rx="${radius}" fill="${COLORS.root}"/>
      <text x="${Math.round(size * 0.18)}" y="${baseline}" font-family="Inter, Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="600" letter-spacing="-${Math.round(size * 0.035)}" fill="${COLORS.sand}">h.</text>
    </svg>`;

  return sharp(Buffer.from(svg)).png().toBuffer();
}

export async function renderOpenGraphImage() {
  const width = 1200;
  const height = 630;
  const title = escapeXml('Ideias em operação.');
  const subtitle = escapeXml('Produto · design · sistemas digitais · IA aplicada');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="20" stdDeviation="24" flood-color="#17120E" flood-opacity="0.14"/>
        </filter>
        <pattern id="grain" width="80" height="80" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="18" r="1" fill="#17120E" opacity="0.025"/>
          <circle cx="58" cy="48" r="1" fill="#17120E" opacity="0.022"/>
          <circle cx="35" cy="67" r="0.8" fill="#17120E" opacity="0.02"/>
        </pattern>
      </defs>

      <rect width="1200" height="630" fill="${COLORS.pearl}"/>
      <rect width="1200" height="630" fill="url(#grain)"/>
      <line x1="76" y1="94" x2="1124" y2="94" stroke="#B7A793" stroke-opacity="0.34"/>
      <line x1="76" y1="538" x2="1124" y2="538" stroke="#B7A793" stroke-opacity="0.28"/>

      <text x="76" y="72" font-family="Inter, Arial, Helvetica, sans-serif" font-size="22" font-weight="600" fill="${COLORS.ink}">henrico.works</text>
      <text x="1124" y="72" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" font-size="13" letter-spacing="2" fill="${COLORS.muted}">SISTEMA · TRABALHO · PROVA</text>

      <g transform="translate(728 168) rotate(-7 170 110)" filter="url(#shadow)">
        <rect x="0" y="0" width="350" height="220" rx="10" fill="${COLORS.root}"/>
        <text x="62" y="151" font-family="Inter, Arial, Helvetica, sans-serif" font-size="112" font-weight="600" letter-spacing="-9" fill="${COLORS.sand}">h.</text>
      </g>

      <g transform="translate(836 314) rotate(-4 145 85)" filter="url(#shadow)">
        <rect x="0" y="0" width="290" height="170" rx="10" fill="#F8F3EC"/>
        <text x="28" y="58" font-family="Inter, Arial, Helvetica, sans-serif" font-size="26" font-weight="600" letter-spacing="-1.2" fill="${COLORS.ink}">henrico.works</text>
        <text x="28" y="89" font-family="Inter, Arial, Helvetica, sans-serif" font-size="13" fill="#5E5349">produto · design · sistemas</text>
        <text x="28" y="141" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" font-size="11" letter-spacing="1.1" fill="#5E5349">HENRICO.WORKS</text>
      </g>

      <text x="76" y="262" font-family="Inter, Arial, Helvetica, sans-serif" font-size="66" font-weight="600" letter-spacing="-4" fill="${COLORS.ink}">${title}</text>
      <text x="76" y="318" font-family="Inter, Arial, Helvetica, sans-serif" font-size="22" font-weight="400" fill="#5A4E44">${subtitle}</text>
      <text x="76" y="488" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" font-size="14" letter-spacing="2" fill="#7D6E61">POR HENRICO AMARAL</text>
    </svg>`;

  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
