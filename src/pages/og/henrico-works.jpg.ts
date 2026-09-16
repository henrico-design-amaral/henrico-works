import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const prerender = true;

export async function GET() {
  const filePath = join(process.cwd(), 'public', 'media', 'henrico-works-hero.webp');
  const bytes = await readFile(filePath);

  return new Response(new Uint8Array(bytes), {
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
