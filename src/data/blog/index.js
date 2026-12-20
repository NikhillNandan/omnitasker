import { BLOG_BATCH_1 } from './articlesBatch1.js'
import { BLOG_BATCH_2 } from './articlesBatch2.js'
import { BLOG_BATCH_3 } from './articlesBatch3.js'
import { BLOG_BATCH_4 } from './articlesBatch4.js'
import { BLOG_BATCH_5 } from './articlesBatch5.js'
import { ARTICLE_EXPANSIONS } from './articleExpansions.js'
import { ARTICLE_DEEP_DIVES, EXAM_META_OVERRIDES } from './articleDeepDive.js'
import { PRIORITY_EXTRAS } from './priorityExtras.js'

const RAW_ARTICLES = [
  ...BLOG_BATCH_1,
  ...BLOG_BATCH_2,
  ...BLOG_BATCH_3,
  ...BLOG_BATCH_4,
  ...BLOG_BATCH_5,
]

export const ALL_ARTICLES = RAW_ARTICLES.map((article) => {
  const extraSections = ARTICLE_EXPANSIONS[article.slug] || []
  const deepSections = ARTICLE_DEEP_DIVES[article.slug] || []
  const prioritySections = PRIORITY_EXTRAS[article.slug] || []
  const metaOverride = EXAM_META_OVERRIDES[article.slug] || {}
  return {
    ...article,
    ...metaOverride,
    sections: [...article.sections, ...extraSections, ...deepSections, ...prioritySections],
  }
})

export const BLOG_CATEGORIES = [
  'All',
  'Govt Exams',
  'PDF Guides',
  'Image Guides',
  'Business & Dev',
  'Privacy & Safety',
]

export function getArticleBySlug(slug) {
  return ALL_ARTICLES.find((a) => a.slug === slug) || null
}

export function getRelatedArticles(article, count = 3) {
  if (!article) return []
  const sameCategory = ALL_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  )
  const others = ALL_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category !== article.category
  )
  return [...sameCategory, ...others].slice(0, count)
}

export function countArticleWords(article) {
  const parts = [article.title, article.excerpt]
  for (const s of article.sections || []) {
    if (s.heading) parts.push(s.heading)
    if (s.paragraphs) parts.push(...s.paragraphs)
    if (s.bullets) parts.push(...s.bullets)
    if (s.steps) {
      for (const st of s.steps) {
        parts.push(st.title, st.desc)
      }
    }
    if (s.table) {
      parts.push(...s.table.headers)
      for (const row of s.table.rows) parts.push(...row)
    }
  }
  for (const f of article.faqs || []) {
    parts.push(f.q, f.a)
  }
  return parts
    .join(' ')
    .replace(/[^\w\s₹]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
}
