# Production SEO verification

The production gate checks the canonical URL, hreflang, Open Graph and Twitter image contract, robots.txt, sitemap.xml, HTTPS convergence and the actual HTTP status and `Content-Type` of the 1200×630 JPEG social card.

This is intentionally a live HTTP check after GitHub Pages convergence, so a green build alone is not treated as proof that social crawlers can retrieve the published image.
