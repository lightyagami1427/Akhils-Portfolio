/*
  Runs after `vite build`. For the home page and every case study it writes an HTML
  file with that page's own title, description, canonical URL, share image,
  structured data and readable text. It also writes the share images, sitemap.xml
  and 404.html.
*/
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrOut = path.join(root, 'node_modules', '.prerender');

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/seo/prerender-entry.jsx', outDir: ssrOut, emptyOutDir: true, copyPublicDir: false },
});
const { pages, SITE_URL } = await import(pathToFileURL(path.join(ssrOut, 'prerender-entry.js')).href);

const escape = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const headFor = ({ meta, jsonLd }) => {
  const url = `${SITE_URL}${meta.path}`;
  const title = escape(meta.title);
  const description = escape(meta.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${meta.image}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};

const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
const ROOT = '<div id="root"></div>';
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) throw new Error('index.html is missing the seo block or #root');

// Share images, 1200×630
const BACKGROUND = '#ededeb';
const ACCENT = '#0c8ce9';
await mkdir(path.join(dist, 'og'), { recursive: true });

const shareImage = async (source, file) =>
  sharp(source).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 82, mozjpeg: true }).toFile(file);

// Home: the portrait as a selected layer, like the hero
const homeShareImage = async (file) => {
  const size = 520;
  const left = Math.round((1200 - size) / 2);
  const top = Math.round((630 - size) / 2);
  const portrait = await sharp(path.join(root, 'src/assets/avatar_headphones.webp'))
    .resize(size, size, { fit: 'cover', position: 'top' })
    .toBuffer();
  const handle = (x, y) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#fff" stroke="${ACCENT}" stroke-width="2"/>`;
  const frame = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect x="${left}" y="${top}" width="${size}" height="${size}" fill="none" stroke="${ACCENT}" stroke-width="2"/>
    ${handle(left, top)}${handle(left + size, top)}${handle(left, top + size)}${handle(left + size, top + size)}
  </svg>`;
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: BACKGROUND } })
    .composite([{ input: portrait, left, top }, { input: Buffer.from(frame), left: 0, top: 0 }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(file);
};

const allPages = pages();
for (const page of allPages) {
  const html = template
    .replace(SEO_BLOCK, headFor(page))
    .replace(ROOT, `<div id="root"><div class="prerender">${page.body}</div></div>`);
  const out = path.join(dist, page.file);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html);

  const slug = page.meta.path === '/' ? 'home' : path.basename(page.file, '.html');
  const ogFile = path.join(dist, 'og', `${slug}.jpg`);
  if (page.cover) await shareImage(path.join(dist, page.cover), ogFile);
  else await homeShareImage(ogFile);
}

// Unknown URLs: the app shell, kept out of search results
await writeFile(
  path.join(dist, '404.html'),
  template.replace(SEO_BLOCK, '<title>Page not found | Akhil Nishtala</title>').replace(
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<meta name="robots" content="noindex" />'
  )
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.meta.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${page.meta.path === '/' ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
await rm(ssrOut, { recursive: true, force: true });

console.log(`prerendered ${allPages.length} pages, share images, sitemap.xml and 404.html`);
