/**
 * Post-Build Static SEO Pre-Renderer & Sitemap Generator for OmniTasker
 *
 * Reads our single-source-of-truth tool guides and blog articles directly from src/data/
 * and generates crawlable, content-rich static HTML files for ALL 39 pages:
 *   - 1 Homepage (dist/index.html)
 *   - 12 Tool pages (dist/<slug>/index.html)
 *   - 1 Blog Index (dist/blog/index.html)
 *   - 20 Blog Articles (dist/blog/<slug>/index.html)
 *   - 5 Trust/Policy pages (about, contact, privacy-policy, terms-of-service, disclaimer)
 *
 * Every generated page contains the full written text, tables, steps, FAQs, internal links,
 * unique title/description/canonical/OG/Twitter tags, and accurate JSON-LD schemas right
 * inside the initial HTML response before JavaScript executes.
 *
 * Also regenerates sitemap.xml in both public/ and dist/.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { TOOL_GUIDE_LIST, buildToolSchemas } from '../src/data/toolGuides.js'
import { ALL_ARTICLES } from '../src/data/blog/index.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const publicDir = path.join(rootDir, 'public')
const SITE_URL = 'https://omnitasker.co.in'
const TODAY = '2026-12-20'

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function headerHtml() {
  return `
    <header style="background:#090d16;border-bottom:1px solid rgba(255,255,255,0.1);padding:16px 24px;">
      <div style="max-width:1100px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
        <a href="/" style="color:#fff;text-decoration:none;font-weight:800;font-size:20px;">OmniTasker</a>
        <nav aria-label="Primary navigation" style="display:flex;gap:16px;flex-wrap:wrap;font-size:14px;">
          <a href="/" style="color:#cbd5e1;text-decoration:none;">Home</a>
          <a href="/govt-exam-photo-resizer" style="color:#cbd5e1;text-decoration:none;">Exam Photo Resizer</a>
          <a href="/pdf-to-word" style="color:#cbd5e1;text-decoration:none;">PDF to Word</a>
          <a href="/blog" style="color:#34d399;text-decoration:none;font-weight:600;">Blog</a>
          <a href="/about" style="color:#cbd5e1;text-decoration:none;">About</a>
          <a href="/contact" style="color:#cbd5e1;text-decoration:none;">Contact</a>
          <a href="/privacy-policy" style="color:#94a3b8;text-decoration:none;">Privacy Policy</a>
          <a href="/terms-of-service" style="color:#94a3b8;text-decoration:none;">Terms</a>
          <a href="/disclaimer" style="color:#94a3b8;text-decoration:none;">Disclaimer</a>
        </nav>
      </div>
    </header>`
}

function footerHtml() {
  return `
    <footer style="background:#090d16;border-top:1px solid rgba(255,255,255,0.1);padding:32px 20px;margin-top:48px;font-size:13px;color:#94a3b8;text-align:center;">
      <p style="margin:0 0 12px 0;">&copy; 2026 OmniTasker. Free, private browser-based utilities for India.</p>
      <nav aria-label="Footer navigation" style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-bottom:12px;">
        <a href="/" style="color:#cbd5e1;text-decoration:none;">Home</a>
        <a href="/blog" style="color:#cbd5e1;text-decoration:none;">Blog &amp; Guides</a>
        <a href="/about" style="color:#cbd5e1;text-decoration:none;">About</a>
        <a href="/contact" style="color:#cbd5e1;text-decoration:none;">Contact</a>
        <a href="/privacy-policy" style="color:#cbd5e1;text-decoration:none;">Privacy Policy</a>
        <a href="/terms-of-service" style="color:#cbd5e1;text-decoration:none;">Terms of Service</a>
        <a href="/disclaimer" style="color:#cbd5e1;text-decoration:none;">Disclaimer</a>
      </nav>
      <p style="margin:0;font-size:12px;color:#64748b;">Support: omnitasker98@gmail.com | Independent utility site (not affiliated with any government authority).</p>
    </footer>`
}

function renderFaqHtml(faqs = [], heading = 'Frequently Asked Questions') {
  if (!faqs.length) return ''
  return `
    <section style="margin-top:32px;">
      <h2 style="font-size:22px;color:#f8fafc;margin-bottom:14px;">${esc(heading)}</h2>
      ${faqs
        .map(
          (f) => `
          <div style="margin-bottom:12px;padding:16px;border:1px solid rgba(255,255,255,0.1);border-radius:12px;background:rgba(255,255,255,0.03);">
            <h3 style="font-size:15px;color:#f1f5f9;margin:0 0 6px 0;">${esc(f.q)}</h3>
            <p style="font-size:14px;color:#cbd5e1;margin:0;line-height:1.6;">${esc(f.a)}</p>
          </div>`
        )
        .join('')}
    </section>`
}

function buildFaqSchema(faqs = []) {
  if (!faqs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

function injectHeadMetadata(baseHtml, { title, description, keywords, canonicalUrl, ogType = 'website', publishedTime, modifiedTime, schemas = [] }) {
  let html = baseHtml

  html = html.replace(/<title>.*?<\/title>/i, `<title>${esc(title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${esc(description)}" />`
  )
  if (keywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${esc(keywords)}" />`
    )
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${esc(canonicalUrl)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${esc(ogType)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${esc(title)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${esc(description)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${esc(canonicalUrl)}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${esc(title)}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${esc(description)}" />`
  )

  const extraMeta = []
  if (ogType === 'article' && publishedTime) {
    extraMeta.push(`    <meta property="article:published_time" content="${esc(publishedTime)}" />`)
    extraMeta.push(`    <meta property="article:author" content="OmniTasker" />`)
  }
  if (ogType === 'article' && modifiedTime) {
    extraMeta.push(`    <meta property="article:modified_time" content="${esc(modifiedTime)}" />`)
  }

  // Strip base WebSite & Organization JSON-LD on subpages so each page emits only its exact structured data
  html = html.replace(/\s*<!-- Structured Data: WebSite & Organization -->[\s\S]*?<\/script>\s*<script type="application\/ld\+json" data-seo-schema="org">[\s\S]*?<\/script>/i, '')

  const schemaTags = schemas
    .filter(Boolean)
    .map(
      (s, i) =>
        `    <script type="application/ld+json" data-seo-schema="prerender-${i}">\n${JSON.stringify(s, null, 2)}\n    </script>`
    )
    .join('\n')

  html = html.replace('</head>', `${extraMeta.join('\n')}\n${schemaTags}\n  </head>`)
  return html
}

function writeRouteHtml(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '')
  const targetDir = clean ? path.join(distDir, clean) : distDir
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8')
}

function renderToolBody(guide) {
  const examHtml = (guide.examSections || [])
    .map(
      (ex) => `
      <div style="margin-bottom:20px;padding:18px;border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
        <h3 style="font-size:18px;color:#f8fafc;margin:0 0 6px 0;">${esc(ex.name)}${ex.lastVerified ? ` <span style="font-size:12px;color:#6ee7b7;">(Last verified: ${esc(ex.lastVerified)})</span>` : ''}</h3>
        <p style="font-size:14px;color:#cbd5e1;margin:0 0 10px 0;">${esc(ex.summary)} ${
          ex.officialUrl
            ? `<a href="${esc(ex.officialUrl)}" rel="noopener noreferrer" style="color:#818cf8;">${esc(ex.officialLabel || ex.officialUrl)}</a>`
            : ''
        }</p>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.15);color:#e2e8f0;text-align:left;">
              <th style="padding:6px 8px 6px 0;">Document</th>
              <th style="padding:6px 8px 6px 0;">Dimensions / Ratio</th>
              <th style="padding:6px 8px 6px 0;">File Size</th>
              <th style="padding:6px 0;">Notes</th>
            </tr>
          </thead>
          <tbody>
            ${ex.rows
              .map(
                (r) => `
              <tr style="border-bottom:1px solid rgba(255,255,255,0.06);color:#cbd5e1;">
                <td style="padding:6px 8px 6px 0;font-weight:600;color:#f1f5f9;">${esc(r.doc)}</td>
                <td style="padding:6px 8px 6px 0;">${esc(r.dimensions)}</td>
                <td style="padding:6px 8px 6px 0;">${esc(r.size)}</td>
                <td style="padding:6px 0;">${esc(r.notes)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`
    )
    .join('')

  return `
    ${headerHtml()}
    <main style="max-width:940px;margin:32px auto;padding:0 20px;font-family:Inter,system-ui,sans-serif;color:#e2e8f0;line-height:1.65;">
      <p style="font-size:12px;color:#94a3b8;"><a href="/" style="color:#94a3b8;">Home</a> &rsaquo; ${esc(guide.title.split('–')[0].trim())} &bull; By <a href="/about" style="color:#cbd5e1;">${esc(guide.author || 'OmniTasker')}</a> (Independent developer) &bull; Last reviewed: ${esc(guide.lastReviewed || 'December 2026')}</p>
      <h1 style="font-size:32px;color:#f8fafc;line-height:1.25;margin:12px 0;">${esc(guide.title.split('|')[0].trim())}</h1>
      <p style="font-size:16px;color:#cbd5e1;margin-bottom:24px;">${esc(guide.description)}</p>

      <section style="margin-bottom:28px;">
        <h2 style="font-size:22px;color:#f8fafc;">${esc(guide.overviewHeading)}</h2>
        ${guide.overviewParagraphs.map((p) => `<p style="font-size:14px;color:#cbd5e1;">${esc(p)}</p>`).join('')}
        ${
          guide.whoIsItFor?.length
            ? `<h3>Who uses this tool most often?</h3><ul>${guide.whoIsItFor.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
            : ''
        }
      </section>

      <section style="margin-bottom:28px;">
        <h2 style="font-size:22px;color:#f8fafc;">${esc(guide.stepsHeading || 'Step-by-step guide')}</h2>
        <ol>${guide.steps.map((s) => `<li><strong>${esc(s.title)}:</strong> ${esc(s.desc)}</li>`).join('')}</ol>
      </section>

      ${examHtml ? `<section style="margin-bottom:28px;"><h2 style="font-size:22px;color:#f8fafc;">Official photo and signature requirement guide (India)</h2><p style="padding:12px;border:1px solid rgba(245,158,11,0.35);border-radius:10px;background:rgba(245,158,11,0.08);font-size:14px;color:#fde68a;"><strong>Always follow the official notification:</strong> Recruitment boards periodically revise photo dimensions, live-capture rules, Name &amp; Date stamps, and KB ceilings between exam cycles. Always verify against the latest official notification PDF before submitting.</p>${examHtml}</section>` : ''}

      <section style="margin-bottom:28px;">
        <h2 style="font-size:22px;color:#f8fafc;">Practical tips</h2>
        <ul>${guide.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <h2 style="font-size:22px;color:#f8fafc;margin-top:20px;">Common mistakes to avoid</h2>
        <ul>${guide.mistakes.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
      </section>

      <section style="margin-bottom:28px;padding:18px;border:1px solid rgba(16,185,129,0.3);border-radius:12px;background:rgba(16,185,129,0.08);">
        <h2 style="font-size:19px;color:#6ee7b7;margin-top:0;">How OmniTasker protects your privacy</h2>
        <p style="font-size:14px;color:#d1fae5;margin:0;">${esc(guide.privacyText)}</p>
      </section>

      ${renderFaqHtml(guide.faqs, guide.faqHeading)}

      <section style="margin-top:32px;">
        <h2 style="font-size:20px;color:#f8fafc;">Related tools &amp; guides</h2>
        <ul>
          ${guide.relatedTools.map((t) => `<li><a href="${esc(t.path)}" style="color:#818cf8;">${esc(t.title)}</a> — ${esc(t.desc)}</li>`).join('')}
          ${guide.relatedPosts.map((p) => `<li><a href="/blog/${esc(p.slug)}" style="color:#34d399;">${esc(p.title)}</a> — ${esc(p.desc)}</li>`).join('')}
        </ul>
      </section>
    </main>
    ${footerHtml()}`
}

function renderArticleBody(article) {
  const sectionsHtml = article.sections
    .map((sec) => {
      const paras = (sec.paragraphs || []).map((p) => `<p style="font-size:15px;color:#cbd5e1;">${esc(p)}</p>`).join('')
      const steps = sec.steps
        ? `<ol>${sec.steps.map((s) => `<li><strong>${esc(s.title)}:</strong> ${esc(s.desc)}</li>`).join('')}</ol>`
        : ''
      const bullets = sec.bullets
        ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`
        : ''
      const table = sec.table
        ? `<table style="width:100%;border-collapse:collapse;font-size:13px;margin:12px 0;">
            <thead><tr style="border-bottom:1px solid rgba(255,255,255,0.15);text-align:left;">${sec.table.headers
              .map((h) => `<th style="padding:8px 10px 8px 0;color:#f8fafc;">${esc(h)}</th>`)
              .join('')}</tr></thead>
            <tbody>${sec.table.rows
              .map(
                (r) => `<tr style="border-bottom:1px solid rgba(255,255,255,0.06);">${r
                  .map((c) => `<td style="padding:8px 10px 8px 0;color:#cbd5e1;">${esc(c)}</td>`)
                  .join('')}</tr>`
              )
              .join('')}</tbody>
          </table>`
        : ''
      const links = sec.links
        ? `<ul>${sec.links.map((l) => `<li><a href="${esc(l.to)}" style="color:#818cf8;">${esc(l.label)}</a></li>`).join('')}</ul>`
        : ''
      return `<section style="margin-bottom:26px;"><h2 style="font-size:22px;color:#f8fafc;">${esc(sec.heading)}</h2>${paras}${steps}${bullets}${table}${links}</section>`
    })
    .join('')

  return `
    ${headerHtml()}
    <main style="max-width:860px;margin:32px auto;padding:0 20px;font-family:Inter,system-ui,sans-serif;color:#e2e8f0;line-height:1.7;">
      <p style="font-size:12px;color:#94a3b8;"><a href="/" style="color:#94a3b8;">Home</a> &rsaquo; <a href="/blog" style="color:#94a3b8;">Blog</a> &rsaquo; ${esc(article.category)}</p>
      <article>
        <header style="margin-bottom:24px;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:18px;">
          <h1 style="font-size:32px;color:#f8fafc;line-height:1.25;margin:8px 0 12px 0;">${esc(article.title)}</h1>
          <p style="font-size:16px;color:#cbd5e1;margin:0 0 10px 0;">${esc(article.excerpt)}</p>
          <p style="font-size:13px;color:#94a3b8;margin:0;">By <a href="/about" style="color:#cbd5e1;">${esc(article.author || 'OmniTasker')}</a> (Independent developer) &bull; Published ${esc(article.publishedDate)}${article.updatedDate && article.updatedDate !== article.publishedDate ? ` &bull; Last reviewed ${esc(article.updatedDate)}` : ''} &bull; ${esc(article.readTime)}</p>
          ${article.category === 'Govt Exams' ? `<p style="margin:12px 0 0 0;padding:12px;border:1px solid rgba(245,158,11,0.35);border-radius:10px;background:rgba(245,158,11,0.08);font-size:13px;color:#fde68a;"><strong>Always follow the official notification:</strong> Reference figures${article.lastVerified ? ` last verified in ${esc(article.lastVerified)}` : ''}. Confirm active rules at ${article.officialUrl ? `<a href="${esc(article.officialUrl)}" rel="noopener noreferrer" style="color:#fde68a;">${esc(article.officialLabel || article.officialUrl)}</a>` : 'the official portal'} before final submission.</p>` : ''}
        </header>
        ${sectionsHtml}
        ${
          article.relatedTools?.length
            ? `<section style="margin:28px 0;padding:18px;border:1px solid rgba(99,102,241,0.3);border-radius:12px;">
                <h2 style="font-size:20px;color:#f8fafc;margin-top:0;">Relevant free browser tools</h2>
                <ul>${article.relatedTools.map((t) => `<li><a href="${esc(t.path)}" style="color:#818cf8;">${esc(t.title)}</a> — ${esc(t.desc)}</li>`).join('')}</ul>
              </section>`
            : ''
        }
        ${renderFaqHtml(article.faqs)}
      </article>
    </main>
    ${footerHtml()}`
}

const TRUST_PAGES = [
  {
    path: '/about',
    title: 'About OmniTasker – Independent Developer, Editorial Policy & Privacy',
    description: 'OmniTasker is built and maintained by an independent developer in India. Read how the browser-based tools work, why the guides can be trusted, and how errors are corrected.',
    type: 'AboutPage',
    includeOrgSchema: true,
    h1: 'About OmniTasker',
    sections: [
      {
        h2: 'About the creator',
        paragraphs: [
          'OmniTasker is built and maintained by an independent developer based in India. The developer is a computer science graduate-to-be who also builds websites and wanted a simpler, safer way to handle routine online document and image work.',
          'The site started out of a very ordinary frustration. While filling government exam and admission forms, photo and signature uploads kept getting rejected for small technical reasons: a JPG landing a couple of kilobytes over the cap, a wrong width-to-height ratio, or a greyish phone shadow behind black ink on white paper. Searching for a quick fix mostly led to two annoying options—websites that uploaded personal IDs, marksheets, and signatures to remote servers, or tools cluttered with paywalls, watermarks, login walls, and pop-up ads.',
          'OmniTasker takes the opposite approach. Every utility on this site runs directly inside the web browser on the visitor’s own phone or computer. Files are processed locally in memory and are never uploaded to OmniTasker’s servers, so private documents stay on the device that opened them. No account, subscription, or watermark sits in the way of a download.',
          'The site continues to grow steadily as a practical project alongside ongoing studies and web development work, focusing on clear tools and honest guides written for Indian students and job applicants.',
        ],
      },
      {
        h2: 'Why you can trust these guides',
        paragraphs: [
          'Exam upload specifications for SSC, UPSC, IBPS, SBI, GATE, NEET, JEE, PAN, and Indian passports are checked against publicly available official notices and portals rather than copied blindly from old blogs. Every exam guide shows a visible Last verified date and links straight to the relevant official website (such as ssc.gov.in, upsconline.nic.in, ibps.in, sbi.co.in, gate2027.iitm.ac.in, nta.ac.in, and passportindia.gov.in).',
          'Readers who spot an outdated rule, broken link, or factual error can email omnitasker98@gmail.com. Verified corrections are updated on the page with a fresh review date.',
        ],
      },
      {
        h2: 'Content and editorial policy',
        paragraphs: [
          'Every guide on OmniTasker is written to help a reader finish a specific task accurately without filler, clickbait, or invented numbers. Where an exam board changes pixel ranges, live-capture rules, or KB limits from cycle to cycle, reference figures are marked as typical and readers are instructed to follow the current official notification PDF. File-size examples reflect real local tests against the actual code powering this site. Dates are never backdated.',
          'OmniTasker is completely independent and is not affiliated with UPSC, SSC, NTA, IBPS, SBI, any IIT/IISc GATE organising committee, Protean (NSDL), UTIITSL, Passport Seva, or any government department.',
        ],
      },
      {
        h2: 'How we handle your files',
        paragraphs: [
          'All 12 utilities (PDF to Word, Word to PDF, Excel to PDF, Images to PDF Maker, PDF Compressor, Merge PDF, Govt Exam Photo Resizer, Image Resizer, Background Remover, Image Compressor, QR Generator, and JSON Formatter) process inputs locally inside the browser via JavaScript and HTML5 Canvas APIs. Zero bytes are transmitted to OmniTasker servers, and closing or refreshing the tab clears working memory automatically. Standard hosting logs, cookies, and contact-form messages are covered in the Privacy Policy.',
        ],
      },
    ],
  },
  {
    path: '/contact',
    title: 'Contact OmniTasker – Support, Bug Reports & Suggestions',
    description: 'Contact OmniTasker for technical help, exam notice corrections, feedback, or inquiries at omnitasker98@gmail.com.',
    type: 'ContactPage',
    h1: 'Contact OmniTasker',
    sections: [
      {
        h2: 'Direct email support',
        p: 'Write directly to omnitasker98@gmail.com or use the contact form on this page. Typical response window is 24–48 hours (Monday–Saturday, IST).',
      },
      {
        h2: 'What you can contact us about',
        p: 'Technical issues with PDF or image conversions, updated Indian government exam photo/signature specifications, broken links, accessibility feedback, tool suggestions, or privacy/data requests.',
      },
      {
        h2: 'Privacy reminder',
        p: 'Because OmniTasker tools run locally in your browser, we never see or store your files. When reporting an issue, please describe your file format and browser version—do not attach private ID cards, marksheets, or signatures.',
      },
    ],
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy – OmniTasker (Cookies, AdSense & DPDP Act)',
    description: 'How OmniTasker handles data: zero server uploads for file tools, Google AdSense cookie disclosures, opt-out options for personalised ads, and India DPDP Act 2023 alignment.',
    type: 'WebPage',
    h1: 'Privacy Policy',
    sections: [
      {
        h2: 'Zero server uploads for file tools',
        p: 'All 12 PDF, image, exam photo, QR, and JSON utilities run strictly locally inside your browser memory using JavaScript, HTML5 Canvas, and client-side Web APIs. Files are never transmitted to, stored on, or inspected by OmniTasker servers. Standard CDN/hosting logs (IP address, browser type, timestamps) are collected only for security and uptime.',
      },
      {
        h2: 'Cookies, Google AdSense & third-party advertising',
        p: 'To keep OmniTasker free, we partner with (or prepare to display) Google AdSense ads in clearly marked content areas. Third-party vendors including Google use cookies to serve ads based on your prior visits to this or other websites. Advertising scripts never access local files processed in your browser tools.',
      },
      {
        h2: 'Opting out of personalised advertising',
        p: 'You can opt out of personalised Google ads at any time via Google My Ad Center (myadcenter.google.com) or participating third-party vendors at aboutads.info/choices. You may also restrict cookies in your browser settings without affecting any tool.',
      },
      {
        h2: 'Digital Personal Data Protection (DPDP) Act, 2023 (India)',
        p: 'OmniTasker respects India’s DPDP Act, 2023 principles including data minimisation and purpose limitation. For any contact message voluntarily emailed or submitted via our contact form, you may request access, correction, or deletion by emailing omnitasker98@gmail.com.',
      },
    ],
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service – OmniTasker',
    description: 'Terms of Service governing access to OmniTasker free online browser utilities and written guides.',
    type: 'WebPage',
    h1: 'Terms of Service',
    sections: [
      {
        h2: 'Free licence and ownership',
        p: 'OmniTasker grants free, non-exclusive permission to use all 12 utilities for lawful personal, academic, and business purposes. You retain 100% ownership of all files processed in your browser. Original guides and site code remain OmniTasker property.',
      },
      {
        h2: 'Acceptable use',
        p: 'Do not use OmniTasker for unlawful activity, document forgery, automated scraping, or attempts to disrupt site availability or security headers.',
      },
      {
        h2: 'Verification & as-is disclaimer',
        p: 'Always verify active government exam specifications against the latest official notification PDF before submitting, and keep backups of original documents. Tools and guides are provided as-is without warranties under the laws of India.',
      },
    ],
  },
  {
    path: '/disclaimer',
    title: 'Disclaimer – OmniTasker',
    description: 'Important disclaimer: OmniTasker is an independent tool website not affiliated with UPSC, SSC, NTA, IBPS, IITs, or any government body.',
    type: 'WebPage',
    h1: 'Disclaimer',
    sections: [
      {
        h2: 'Not affiliated with any government authority',
        p: 'OmniTasker is an independent private website and is not affiliated with, endorsed by, or connected to UPSC, SSC, NTA, IBPS, SBI, any IIT/IISc GATE committee, Protean (NSDL), UTIITSL, Passport Seva, or any central or state government department.',
      },
      {
        h2: 'Check official notifications',
        p: 'Recruitment boards update photo sizes, live-capture rules, Name/Date stamp policies, and KB limits frequently. Always verify exact numbers in the current official notification PDF before final submission and fee payment.',
      },
      {
        h2: 'Tool output, backups & reporting corrections',
        p: 'Always verify converted files, numbers, dates, and UPI IDs before sharing or paying, and keep original backups. Report any outdated link or factual mistake to omnitasker98@gmail.com.',
      },
    ],
  },
]

function generateSitemap(entries) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${SITE_URL}${e.path}</loc>
    <lastmod>${e.lastmod || TODAY}</lastmod>
    <changefreq>${e.changefreq || 'monthly'}</changefreq>
    <priority>${e.priority || '0.7'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf8')
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8')
  console.log(`  ✓ Wrote sitemap.xml with ${entries.length} canonical URLs`)
}

function main() {
  const templatePath = path.join(distDir, 'index.html')
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run "vite build" first.')
    process.exit(1)
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf8')
  const sitemapEntries = []

  // 1. Homepage (keep base WebSite JSON-LD + inject rich crawlable body)
  sitemapEntries.push({ path: '/', lastmod: TODAY, changefreq: 'weekly', priority: '1.0' })
  const homeBody = `
    ${headerHtml()}
    <main style="max-width:1050px;margin:32px auto;padding:0 20px;font-family:Inter,system-ui,sans-serif;color:#e2e8f0;line-height:1.65;">
      <section style="text-align:center;margin-bottom:40px;">
        <h1 style="font-size:36px;color:#f8fafc;margin-bottom:12px;">OmniTasker – Free Online PDF, Image &amp; Govt Exam Photo Tools</h1>
        <p style="font-size:16px;color:#cbd5e1;max-width:760px;margin:0 auto;">
          Free, private browser-based utilities for Indian students, competitive exam applicants, small businesses, and developers. Convert PDF to Word, Word to PDF, Excel to PDF, resize UPSC/SSC/GATE/IBPS/NEET photos, compress images in KB, merge PDFs, generate permanent UPI QR codes, and format JSON with zero server uploads.
        </p>
      </section>
      <section style="margin-bottom:40px;">
        <h2 style="font-size:24px;color:#f8fafc;">All 12 Free Browser Tools</h2>
        <ul style="line-height:1.9;">
          ${TOOL_GUIDE_LIST.map((g) => `<li><a href="${esc(g.path)}" style="color:#818cf8;font-weight:600;">${esc(g.title.split('–')[0].trim())}</a> — ${esc(g.description)}</li>`).join('')}
        </ul>
      </section>
      <section style="margin-bottom:40px;">
        <h2 style="font-size:24px;color:#f8fafc;">Popular Exam Guides</h2>
        <ul style="line-height:1.9;">
          <li><a href="/blog/ssc-cgl-chsl-photo-signature-requirements" style="color:#fde68a;font-weight:600;">SSC CGL &amp; CHSL Photo and Signature Guide</a></li>
          <li><a href="/blog/upsc-otr-photo-signature-guidelines" style="color:#fde68a;font-weight:600;">UPSC OTR Photo &amp; Triple Signature Guide</a></li>
          <li><a href="/blog/ibps-sbi-bank-photo-signature-declaration-guide" style="color:#fde68a;font-weight:600;">IBPS &amp; SBI 4-Slot Upload Guide</a></li>
          <li><a href="/blog/gate-exam-photo-signature-requirements" style="color:#fde68a;font-weight:600;">GATE 2027 Photo &amp; Signature Specs</a></li>
          <li><a href="/blog/neet-ug-photo-postcard-signature-guide" style="color:#fde68a;font-weight:600;">NEET UG Passport &amp; 4&quot;&times;6&quot; Postcard Guide</a></li>
          <li><a href="/blog/pan-card-and-indian-passport-photo-size-guide" style="color:#fde68a;font-weight:600;">PAN Card &amp; Indian Passport Photo Guide</a></li>
        </ul>
      </section>
      <section style="margin-bottom:40px;">
        <h2 style="font-size:24px;color:#f8fafc;">Latest 6 Practical Guides</h2>
        <p><a href="/blog" style="color:#34d399;font-weight:600;">Browse all 20 guides on the OmniTasker Blog &rarr;</a></p>
        <ul style="line-height:1.9;">
          ${[...ALL_ARTICLES]
            .sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''))
            .slice(0, 6)
            .map((a) => `<li><a href="/blog/${esc(a.slug)}" style="color:#34d399;">${esc(a.title)}</a> (${esc(a.publishedDate)})</li>`)
            .join('')}
        </ul>
      </section>
    </main>
    ${footerHtml()}`
  writeRouteHtml('/', baseHtml.replace('<div id="root"></div>', `<div id="root">${homeBody}</div>`))
  console.log('  ✓ Pre-rendered / (homepage)')

  // 2. All 12 Tool Pages
  for (const guide of TOOL_GUIDE_LIST) {
    const canonicalUrl = `${SITE_URL}${guide.path}`
    const schemas = [...buildToolSchemas(guide, 'Online Utilities'), buildFaqSchema(guide.faqs)]
    const html = injectHeadMetadata(baseHtml, {
      title: guide.title,
      description: guide.description,
      keywords: guide.keywords,
      canonicalUrl,
      schemas,
    }).replace('<div id="root"></div>', `<div id="root">${renderToolBody(guide)}</div>`)

    writeRouteHtml(guide.path, html)
    sitemapEntries.push({ path: guide.path, lastmod: TODAY, changefreq: 'weekly', priority: '0.9' })
  }
  console.log(`  ✓ Pre-rendered ${TOOL_GUIDE_LIST.length} tool pages`)

  // 3. Blog Index (/blog)
  const blogIndexSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'OmniTasker Blog & Practical Guides',
      url: `${SITE_URL}/blog`,
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog & Guides', item: `${SITE_URL}/blog` },
      ],
    },
  ]
  const blogIndexBody = `
    ${headerHtml()}
    <main style="max-width:1000px;margin:32px auto;padding:0 20px;font-family:Inter,system-ui,sans-serif;color:#e2e8f0;line-height:1.65;">
      <h1 style="font-size:34px;color:#f8fafc;">Practical Guides &amp; How-To Articles</h1>
      <p style="font-size:16px;color:#cbd5e1;">20 original guides written by <a href="/about" style="color:#818cf8;">OmniTasker</a> (Independent developer) for Indian students, job applicants, small businesses, and developers.</p>
      <ul>
        ${ALL_ARTICLES.map(
          (a) =>
            `<li style="margin-bottom:14px;"><a href="/blog/${esc(a.slug)}" style="color:#34d399;font-size:17px;font-weight:700;">${esc(a.title)}</a><br /><span style="font-size:13px;color:#94a3b8;">${esc(a.category)} &bull; ${esc(a.publishedDate)} &bull; ${esc(a.readTime)}</span><br /><span style="font-size:14px;color:#cbd5e1;">${esc(a.excerpt)}</span></li>`
        ).join('')}
      </ul>
    </main>
    ${footerHtml()}`
  writeRouteHtml(
    '/blog',
    injectHeadMetadata(baseHtml, {
      title: 'Blog & Practical Guides – Exam Photos, PDF Tips & Privacy | OmniTasker',
      description: 'Read 20 original step-by-step guides for Indian students, job applicants, small businesses, and developers.',
      keywords: 'omnitasker blog, ssc photo guide, upsc otr guide, reduce image size 20kb 50kb, compress pdf guide',
      canonicalUrl: `${SITE_URL}/blog`,
      schemas: blogIndexSchemas,
    }).replace('<div id="root"></div>', `<div id="root">${blogIndexBody}</div>`)
  )
  sitemapEntries.push({ path: '/blog', lastmod: TODAY, changefreq: 'weekly', priority: '0.85' })
  console.log('  ✓ Pre-rendered /blog index')

  // 4. All 20 Blog Articles
  for (const article of ALL_ARTICLES) {
    const routePath = `/blog/${article.slug}`
    const canonicalUrl = `${SITE_URL}${routePath}`
    const schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedDate,
        dateModified: article.updatedDate || article.publishedDate,
        inLanguage: 'en-IN',
        author: { '@type': 'Organization', name: 'OmniTasker', url: `${SITE_URL}/` },
        publisher: { '@type': 'Organization', name: 'OmniTasker', url: `${SITE_URL}/` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        image: `${SITE_URL}/og-image.png`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog & Guides', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
        ],
      },
      buildFaqSchema(article.faqs),
    ]
    const html = injectHeadMetadata(baseHtml, {
      title: `${article.title} | OmniTasker`,
      description: article.metaDescription,
      canonicalUrl,
      ogType: 'article',
      publishedTime: article.publishedDate,
      modifiedTime: article.updatedDate || article.publishedDate,
      schemas,
    }).replace('<div id="root"></div>', `<div id="root">${renderArticleBody(article)}</div>`)

    writeRouteHtml(routePath, html)
    sitemapEntries.push({
      path: routePath,
      lastmod: article.updatedDate || article.publishedDate,
      changefreq: 'monthly',
      priority: '0.8',
    })
  }
  console.log(`  ✓ Pre-rendered ${ALL_ARTICLES.length} blog articles`)

  // 5. Trust & Policy Pages
  for (const tp of TRUST_PAGES) {
    const canonicalUrl = `${SITE_URL}${tp.path}`
    const schemas = [
      {
        '@context': 'https://schema.org',
        '@type': tp.type,
        name: tp.h1,
        url: canonicalUrl,
        description: tp.description,
        inLanguage: 'en-IN',
      },
      ...(tp.includeOrgSchema
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'OmniTasker',
              url: `${SITE_URL}/`,
              email: 'omnitasker98@gmail.com',
              description:
                'Independent browser-based utility site built for Indian students, job applicants, small businesses, and developers.',
            },
          ]
        : []),
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: tp.h1, item: canonicalUrl },
        ],
      },
    ]
    const body = `
      ${headerHtml()}
      <main style="max-width:860px;margin:32px auto;padding:0 20px;font-family:Inter,system-ui,sans-serif;color:#e2e8f0;line-height:1.7;">
        <h1 style="font-size:32px;color:#f8fafc;">${esc(tp.h1)}</h1>
        ${tp.sections
          .map((s) => {
            const paras = s.paragraphs ? s.paragraphs : [s.p]
            return `<section style="margin-bottom:22px;"><h2 style="font-size:20px;color:#f8fafc;">${esc(s.h2)}</h2>${paras
              .filter(Boolean)
              .map((p) => `<p style="font-size:15px;color:#cbd5e1;">${esc(p)}</p>`)
              .join('')}</section>`
          })
          .join('')}
      </main>
      ${footerHtml()}`
    writeRouteHtml(
      tp.path,
      injectHeadMetadata(baseHtml, {
        title: tp.title,
        description: tp.description,
        canonicalUrl,
        schemas,
      }).replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    )
    sitemapEntries.push({ path: tp.path, lastmod: TODAY, changefreq: 'monthly', priority: '0.6' })
  }
  console.log(`  ✓ Pre-rendered ${TRUST_PAGES.length} trust & policy pages`)

  // 6. Regenerate sitemap.xml in public/ and dist/
  generateSitemap(sitemapEntries)
  console.log(`\nDone! Generated ${sitemapEntries.length} crawlable static pages + sitemap.xml.`)
}

main()
