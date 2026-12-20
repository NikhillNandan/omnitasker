import { useEffect } from 'react'
import { SITE_CONFIG } from '../../config/siteConfig'

/**
 * SEO component to dynamically manage title, meta description, canonical URL,
 * Open Graph / Twitter Card tags, and JSON-LD structured data on client navigation.
 *
 * Pre-rendered static HTML entrypoints also carry the exact same metadata
 * so crawlers see complete tags before JavaScript executes.
 */
export default function SEO({
  title,
  description,
  keywords,
  canonicalPath = '',
  type = 'website',
  ogImage = SITE_CONFIG.ogImage,
  publishedTime = null,
  modifiedTime = null,
  author = SITE_CONFIG.author,
  robots = 'index, follow',
  schema = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? title.includes('OmniTasker')
        ? title
        : `${title} | OmniTasker`
      : `${SITE_CONFIG.name} – Free Online PDF, Image & Exam Photo Tools`

    document.title = fullTitle

    const setMeta = (key, content, isProperty = false) => {
      if (!content) return
      const attr = isProperty ? 'property' : 'name'
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    const removeMeta = (key, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name'
      const el = document.querySelector(`meta[${attr}="${key}"]`)
      if (el) el.remove()
    }

    if (description) {
      setMeta('description', description)
      setMeta('og:description', description, true)
      setMeta('twitter:description', description)
    }

    if (keywords) {
      setMeta('keywords', keywords)
    }

    setMeta('author', author)
    setMeta('robots', robots)
    setMeta('og:site_name', SITE_CONFIG.name, true)
    setMeta('og:locale', SITE_CONFIG.locale, true)
    setMeta('og:type', type, true)
    setMeta('og:title', fullTitle, true)
    setMeta('og:image', ogImage, true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:image', ogImage)

    if (type === 'article' && publishedTime) {
      setMeta('article:published_time', publishedTime, true)
      setMeta('article:author', author, true)
    } else {
      removeMeta('article:published_time', true)
      removeMeta('article:author', true)
    }

    if (type === 'article' && modifiedTime) {
      setMeta('article:modified_time', modifiedTime, true)
    } else {
      removeMeta('article:modified_time', true)
    }

    // Always point canonical URL to production domain
    const rawPath = canonicalPath || window.location.pathname
    const normalizedPath =
      rawPath === '/' ? '/' : rawPath.startsWith('/') ? rawPath.replace(/\/+$/, '') : `/${rawPath.replace(/\/+$/, '')}`
    const fullCanonical = `${SITE_CONFIG.url}${normalizedPath}`

    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', fullCanonical)
    setMeta('og:url', fullCanonical, true)

    // Remove previously injected dynamic JSON-LD nodes
    document.querySelectorAll('script[data-seo-schema="dynamic"]').forEach((node) => node.remove())

    // Support either a single schema object or an array of schemas
    const schemas = Array.isArray(schema) ? schema.filter(Boolean) : schema ? [schema] : []
    schemas.forEach((s, index) => {
      const scriptTag = document.createElement('script')
      scriptTag.type = 'application/ld+json'
      scriptTag.setAttribute('data-seo-schema', 'dynamic')
      scriptTag.id = `json-ld-schema-${index}`
      scriptTag.textContent = JSON.stringify(s)
      document.head.appendChild(scriptTag)
    })

    return () => {
      document.querySelectorAll('script[data-seo-schema="dynamic"]').forEach((node) => node.remove())
    }
  }, [title, description, keywords, canonicalPath, type, ogImage, publishedTime, modifiedTime, author, robots, schema])

  return null
}
