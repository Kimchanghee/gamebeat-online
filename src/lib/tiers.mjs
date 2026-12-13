// 2026-12-13 수익 축 분류 — 어떤 글을 색인에 남기고 어떤 글을 noindex 로 두는지 한 곳에서 정한다.
// 데이터: src/data/monetization-tiers.json (아마존 요율 기준, 창희 님 승인 계획 §4-8).
// 쓰는 곳: src/pages/picks/[slug].astro(Base 의 noindex), astro.config.mjs(sitemap 제외), scripts/gate.mjs, tests/tiers.test.mjs.
import tiers from '../data/monetization-tiers.json' with { type: 'json' };

export const TIERS = tiers;

/** 이 글을 검색 색인에서 뺄 것인가. 카테고리 또는 슬러그로만 판단한다(본문 추측 금지). */
export function isNoindex(post) {
  const cat = String(post?.category ?? post?.data?.category ?? '').toLowerCase();
  const slug = String(post?.slug ?? post?.data?.slug ?? '');
  if ((tiers.noindexSlugs || []).includes(slug)) return true;
  return (tiers.noindexCategories || []).includes(cat);
}

/** 색인에 남는 축(3% 우선). */
export function isCoreCategory(category) {
  return (tiers.keep || []).includes(String(category || '').toLowerCase());
}

/** 아마존 심사용 하한(사이트당 10편)을 지키는지 — 색인 가능한 글이 10편 미만이면 true. */
export function belowAmazonFloor(posts) {
  const indexed = (posts || []).filter((p) => !isNoindex(p)).length;
  return indexed < 10 ? { indexed, floor: 10 } : null;
}

export default { isNoindex, isCoreCategory, belowAmazonFloor, TIERS };
