import sharp from 'sharp';

const COLORS = {
  pearl: '#F2EFE9',
  ink: '#17120E',
};

export async function renderBrandIcon(size: number) {
  const radius = Math.round(size * 0.18);
  const fontSize = Math.round(size * 0.5);
  const baseline = Math.round(size * 0.71);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <rect width="${size}" height="${size}" rx="${radius}" fill="${COLORS.pearl}"/>
      <text x="${Math.round(size * 0.16)}" y="${baseline}" font-family="Inter, Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="600" letter-spacing="-${Math.round(size * 0.04)}" fill="${COLORS.ink}">h.</text>
    </svg>`;

  return sharp(Buffer.from(svg)).png().toBuffer();
}
