import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { parse } from 'yaml';
import { site, productHref, productRel, providerForHost, programActive } from './src/site.config.ts';
import { isNoindex } from './src/lib/tiers.mjs';

// lastmod map from real content dates (frontmatter `updated`), never build time.
function contentDates() {
  const map = new Map();
  for (const [dir, prefix] of [['src/content/guides', '/guides/'], ['src/content/posts', '/picks/']]) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.md') || f.startsWith('_')) continue;
      const raw = readFileSync(`${dir}/${f}`, 'utf8');
      const fm = parse(raw.split(/^---\s*$/m)[1] ?? '');
      map.set(`${site.url}${prefix}${fm.slug}/`, String(fm.updated).slice(0, 10));
    }
  }
  return map;
}
const dates = contentDates();
const latest = [...dates.values(), site.siteUpdated].sort().at(-1);

// 2026-12-13: noindex 글(PC 부품·콘솔 축)은 사이트맵에서 뺀다. 페이지 메타와 같은 판단(src/lib/tiers.mjs)을 쓴다.
function noindexPaths() {
  const out = new Set();
  if (!existsSync('src/content/posts')) return out;
  for (const f of readdirSync('src/content/posts')) {
    if (!f.endsWith('.md') || f.startsWith('_')) continue;
    const fm = parse(readFileSync(`src/content/posts/${f}`, 'utf8').split(/^---\s*$/m)[1] ?? '');
    if (isNoindex({ category: fm.category, slug: fm.slug })) out.add(`/picks/${fm.slug}/`);
  }
  return out;
}
const excluded = noindexPaths();

// Rewrites Amazon product links in markdown bodies so in-text href == card href == CTA href.
function rehypeProductLinks() {
  const hosts = site.providerAllowlist.amazon;
  let inPost = false;
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a' && node.properties?.href) {
      try {
        const u = new URL(String(node.properties.href));
        const prov = providerForHost(u.hostname);
        if (hosts.includes(u.hostname) || (inPost && prov && prov !== 'amazon' && programActive(prov))) {
          node.properties.href = productHref(u.toString(), prov ?? undefined);
          node.properties.rel = productRel().split(' ');
          node.properties.className = ['product-link'];
          node.properties['data-outbound'] = u.hostname;
        }
      } catch {}
    }
    for (const c of node.children ?? []) walk(c);
  };
  return (tree, file) => { inPost = /[\\/]content[\\/]posts[\\/]/.test(String(file?.path ?? '')); walk(tree); };
}

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypeProductLinks] },
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.includes('/404')) return false;
        try {
          const p = new URL(page).pathname;
          if (excluded.has(p)) return false;
        } catch {}
        return true;
      },
      serialize(item) {
        item.lastmod = dates.get(item.url) ?? (item.url.match(/\/(guides|picks|category)\/$|\.online\/$/) ? latest : site.siteUpdated);
        return item;
      },
    }),
  ],
});
