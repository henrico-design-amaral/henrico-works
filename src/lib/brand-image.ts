import sharp from 'sharp';

const COLORS = {
  root: '#17120E',
  surface: '#211A14',
  pearl: '#F2EFE9',
  pearlSoft: '#F8F4EE',
  sand: '#C9B89F',
  sandDeep: '#9C7A54',
  ink: '#17120E',
  muted: '#6C5D50',
  line: '#B7A793',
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
  const titleLine1 = escapeXml('Ideias em');
  const titleLine2 = escapeXml('operação.');
  const subtitle = escapeXml('Produto, design, sistemas digitais e IA aplicada.');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="soft" x1="0" x2="1">
          <stop offset="0" stop-color="${COLORS.pearl}"/>
          <stop offset="0.66" stop-color="${COLORS.pearl}"/>
          <stop offset="0.66" stop-color="#E8DFD2"/>
          <stop offset="0.86" stop-color="#E8DFD2"/>
          <stop offset="0.86" stop-color="#D9C8B2"/>
          <stop offset="1" stop-color="#D9C8B2"/>
        </linearGradient>
      </defs>

      <rect width="1200" height="630" fill="url(#soft)"/>
      <line x1="70" y1="76" x2="1130" y2="76" stroke="${COLORS.line}" stroke-opacity="0.48"/>
      <line x1="70" y1="554" x2="1130" y2="554" stroke="${COLORS.line}" stroke-opacity="0.42"/>

      <text x="70" y="128" font-family="Inter, Arial, Helvetica, sans-serif" font-size="29" font-weight="600" letter-spacing="-1" fill="${COLORS.ink}">henrico.works</text>

      <text x="70" y="244" font-family="Inter, Arial, Helvetica, sans-serif" font-size="74" font-weight="600" letter-spacing="-4.6" fill="${COLORS.ink}">${titleLine1}</text>
      <text x="70" y="316" font-family="Inter, Arial, Helvetica, sans-serif" font-size="74" font-weight="600" letter-spacing="-4.6" fill="${COLORS.ink}">${titleLine2}</text>

      <text x="70" y="382" font-family="Inter, Arial, Helvetica, sans-serif" font-size="22" fill="${COLORS.muted}">${subtitle}</text>
      <line x1="70" y1="424" x2="148" y2="424" stroke="${COLORS.sandDeep}" stroke-width="2"/>

      <text x="70" y="523" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" font-size="13" letter-spacing="1.7" fill="${COLORS.sandDeep}">HENRICO AMARAL  /  SÃO PAULO, BR</text>

      <g transform="translate(812 105)">
        <rect x="0" y="0" width="300" height="420" rx="10" fill="${COLORS.root}"/>
        <text x="58" y="247" font-family="Inter, Arial, Helvetica, sans-serif" font-size="180" font-weight="500" letter-spacing="-14" fill="${COLORS.sand}">h.</text>
        <line x1="28" y1="356" x2="272" y2="356" stroke="${COLORS.sand}" stroke-opacity="0.28"/>
        <text x="28" y="392" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" font-size="11" letter-spacing="1.4" fill="${COLORS.sand}">SISTEMA · TRABALHO · PROVA</text>
      </g>
    </svg>`;

  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
