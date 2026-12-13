// 2026-12-13 수익 축 분류·형식 게이트 시험 — noindex 대상과 새 형식 필수 항목.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isNoindex, isCoreCategory, belowAmazonFloor, TIERS } from '../src/lib/tiers.mjs';
import { checkPostSource, splitMd } from '../scripts/gate-lib.mjs';
import { site } from '../src/site.config.ts';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

test('noindex: PC 부품·확장(capture)과 모니터는 색인 제외, 헤드셋·의자·데스크는 유지', () => {
  assert.equal(isNoindex({ category: 'capture', slug: 'x' }), true);
  assert.equal(isNoindex({ category: 'monitors', slug: 'x' }), true);
  assert.equal(isNoindex({ category: 'headsets', slug: 'x' }), false);
  assert.equal(isNoindex({ category: 'mice', slug: 'x' }), false);
  assert.equal(isNoindex({ category: 'keyboards', slug: 'x' }), false);
  assert.equal(isCoreCategory('headsets'), true);
  assert.equal(isCoreCategory('capture'), false);
  assert.ok(Array.isArray(TIERS.noindexCategories));
});

test('slug override makes one page noindex without touching its category', () => {
  const before = isNoindex({ category: 'headsets', slug: 'console-only-post' });
  TIERS.noindexSlugs.push('console-only-post');
  try { assert.equal(before, false); assert.equal(isNoindex({ category: 'headsets', slug: 'console-only-post' }), true); }
  finally { TIERS.noindexSlugs.pop(); }
});

test('Amazon 10-post floor: fewer than 10 indexed posts is reported', () => {
  const posts = Array.from({ length: 8 }, (_, i) => ({ category: 'headsets', slug: `h${i}` }));
  assert.deepEqual(belowAmazonFloor(posts), { indexed: 8, floor: 10 });
  assert.equal(belowAmazonFloor([...posts, ...Array.from({ length: 3 }, (_, i) => ({ category: 'mice', slug: `m${i}` }))]), null);
});

const ctx = { allowlist: site.providerAllowlist, log: [], otherPosts: [], publicDir: join(ROOT, 'src/content/posts/_examples/assets'), rootDir: ROOT };
function fm(over = {}) {
  const parsed = splitMd(readFileSync(join(ROOT, 'src/content/posts/_examples/pass-example.md'), 'utf8'));
  return { fm: { ...parsed.fm, ...over }, body: parsed.body };
}
const COMPARE = { columns: ['Check', 'This pick', 'Other type'], rows: [['Connection', 'USB dongle', '3.5 mm']] };
const IMGS = Array.from({ length: 4 }, (_, i) => ({ src: '/images/picks/x/a.svg', alt: `Diagram ${i} of the connection path`, role: i ? 'detail' : 'cover', credit: 'GameBeat diagram', rights: 'own' }));

test('a post updated from 2026-12-14 must carry compare, 4+ images, downside, skip and /how-we-test', () => {
  const base = { updated: '2026-12-14T10:00:00+09:00', images: IMGS, compare: COMPARE };
  const body = fm().body + '\n## The downside\nOne limit.\n\n## Who should skip it\nSkip it if.\n\nSee [how we test](/how-we-test/).\n';
  assert.deepEqual(checkPostSource(fm(base).fm, body, ctx).filter((x) => x.startsWith('format:')), []);
  const none = { updated: '2026-12-14T10:00:00+09:00', images: IMGS };
  assert.ok(checkPostSource(fm(none).fm, body, ctx).some((x) => x.includes('compare table')));
  // a body without the four blocks is refused even when the compare table exists
  const bare = fm().body.replace('## Who should skip this kind of drive?', '## Which buyers this ignores?');
  const errs = checkPostSource(fm(base).fm, bare, ctx).join('\n');
  for (const needle of ['The downside', 'Who should skip', '/how-we-test']) assert.ok(errs.includes(needle), needle);
  assert.ok(checkPostSource(fm({ ...base, images: IMGS.slice(0, 3) }).fm, body, ctx).some((x) => x.startsWith('format: 3 images')));
  assert.ok(checkPostSource(fm({ ...base, compare: { ...COMPARE, columns: ['a', 'b', 'c', 'd', 'e', 'f'] } }).fm, body, ctx).some((x) => x.includes('compare table')));
});

test('legacy posts (updated before 2026-12-14) are not blocked by the new format rules', () => {
  assert.deepEqual(checkPostSource(fm({ updated: '2026-11-01T10:00:00+09:00' }).fm, fm().body, ctx).filter((x) => x.startsWith('format:')), []);
});
