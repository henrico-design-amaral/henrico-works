import { renderBrandIcon } from '../lib/brand-image';

export const prerender = true;

export async function GET() {
  const png = await renderBrandIcon(192);
  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
