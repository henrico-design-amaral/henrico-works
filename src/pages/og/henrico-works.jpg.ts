import { join } from 'node:path';
import sharp from 'sharp';

export const prerender = true;

const WIDTH = 1200;
const HEIGHT = 630;

export async function GET() {
  const filePath = join(process.cwd(), 'public', 'media', 'henrico-works-hero.webp');
  const jpeg = await sharp(filePath)
    .resize(WIDTH, HEIGHT, {
      fit: 'cover',
      position: 'centre',
    })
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
