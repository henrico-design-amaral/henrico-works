import { join } from 'node:path';
import sharp from 'sharp';

export const prerender = true;

const WIDTH = 1200;
const HEIGHT = 630;

const typography = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
    <g fill="#17120E" font-family="Inter, Arial, Helvetica, sans-serif">
      <text x="72" y="236" font-size="34" font-weight="600" letter-spacing="-1.2">henrico.works</text>
      <text x="72" y="352" font-size="76" font-weight="600" letter-spacing="-3.2">design, produto</text>
      <text x="72" y="430" font-size="76" font-weight="600" letter-spacing="-3.2">e estratégia.</text>
      <text x="72" y="548" font-size="24" font-weight="500" letter-spacing="-.3" fill="#5D5148">Pense simples. Faça melhor. Torne-se inevitável.</text>
    </g>
  </svg>
`);

export async function GET() {
  const backgroundPath = join(process.cwd(), 'public', 'media', 'henrico-works-hero-v2.svg');
  const iconPath = join(process.cwd(), 'public', 'favicon.svg');
  const icon = await sharp(iconPath).resize(92, 92).png().toBuffer();

  const jpeg = await sharp(backgroundPath)
    .resize(WIDTH, HEIGHT, {
      fit: 'cover',
      position: 'centre',
    })
    .composite([
      { input: icon, left: 72, top: 68 },
      { input: typography, left: 0, top: 0 },
    ])
    .jpeg({
      quality: 90,
      progressive: true,
      chromaSubsampling: '4:4:4',
    })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}
