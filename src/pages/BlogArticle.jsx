import { Link, useParams } from 'react-router-dom'
import { Calendar, Clock, User, ArrowLeft, Wrench, ArrowRight, BookOpen } from 'lucide-react'
import SEO from '../components/layout/SEO'
import FaqSection from '../components/ui/FaqSection'
import AdSlot from '../components/layout/AdSlot'
import { getArticleBySlug, getRelatedArticles } from '../data/blog'

export default function BlogArticle() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <SEO
          title="Article Not Found | OmniTasker"
          description="The requested guide could not be found. Browse all OmniTasker guides on exam photos, PDF workflows, and privacy."
          canonicalPath="/blog"
          robots="noindex, follow"
        />
        <h1 className="font-display text-3xl font-bold text-slate-100">Guide not found</h1>
        <p className="text-sm text-slate-400">
          This guide URL does not exist or may have moved. Browse all 20 practical guides below.
        </p>
        <Link to="/blog" className="btn-primary inline-flex">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all guides</span>
        </Link>
      </div>
    )
  }

  const related = getRelatedArticles(article, 3)
  const canonicalPath = `/blog/${article.slug}`
  const pageUrl = `https://omnitasker.co.in${canonicalPath}`

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedDate,
      dateModified: article.updatedDate || article.publishedDate,
      inLanguage: 'en-IN',
      author: {
        '@type': 'Organization',
        name: 'OmniTasker',
        url: 'https://omnitasker.co.in/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'OmniTasker',
        url: 'https://omnitasker.co.in/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://omnitasker.co.in/favicon.svg',
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
      image: 'https://omnitasker.co.in/og-image.png',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://omnitasker.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Blog & Guides', item: 'https://omnitasker.co.in/blog' },
        { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl },
      ],
    },
  ]

  const midSectionIndex = Math.max(1, Math.floor(article.sections.length / 2) - 1)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-in">
      <SEO
        title={`${article.title} | OmniTasker`}
        description={article.metaDescription}
        canonicalPath={canonicalPath}
        type="article"
        publishedTime={article.publishedDate}
        modifiedTime={article.updatedDate || article.publishedDate}
        author={article.author}
        schema={schemas}
      />

      <div className="mb-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-brand-300 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Guides</span>
        </Link>
      </div>

      <article className="space-y-8">
        {/* Article Header */}
        <header className="space-y-4 border-b border-white/10 pb-6">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/15 border border-brand-500/30 text-brand-300">
            {article.category}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-100 leading-tight tracking-tight">
            {article.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {article.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-brand-400" />
              <span>
                By{' '}
                <Link
                  to="/about"
                  className="text-slate-100 font-semibold hover:text-brand-300 underline decoration-white/20 underline-offset-2"
                >
                  {article.author || 'OmniTasker'}
                </Link>{' '}
                <span className="text-slate-400">(Independent developer)</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>Published {article.publishedDate}</span>
            </span>
            {article.updatedDate && article.updatedDate !== article.publishedDate && (
              <span className="text-slate-400">
                Last reviewed: <strong className="text-emerald-300">{article.updatedDate}</strong>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{article.readTime}</span>
            </span>
          </div>
          {article.category === 'Govt Exams' && (
            <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-100 leading-relaxed">
              <strong>Always follow the official notification:</strong>{' '}
              Exam boards revise upload specs, live-photo rules, and KB limits across cycles.
              {article.lastVerified && (
                <>
                  {' '}Reference figures in this guide were last verified in{' '}
                  <strong>{article.lastVerified}</strong>.
                </>
              )}{' '}
              Always confirm the exact rules inside the latest official notification PDF
              {article.officialUrl && (
                <>
                  {' '}at{' '}
                  <a
                    href={article.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-amber-200 hover:text-white font-semibold"
                  >
                    {article.officialLabel || article.officialUrl}
                  </a>
                </>
              )}{' '}
              before submitting your form.
            </div>
          )}
        </header>

        {/* Sections */}
        <div className="space-y-8">
          {article.sections.map((section, idx) => (
            <div key={idx}>
              <section className="glass-card p-6 sm:p-8 border border-white/10 space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                  {section.heading}
                </h2>

                {section.paragraphs &&
                  section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-sm text-slate-300 leading-relaxed">
                      {p}
                    </p>
                  ))}

                {section.steps && (
                  <ol className="space-y-3 pt-1">
                    {section.steps.map((st, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex gap-3.5 p-4 rounded-xl bg-white/[0.03] border border-white/8"
                      >
                        <span className="w-6 h-6 rounded-lg bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <div className="space-y-1">
                          <h3 className="text-sm font-semibold text-slate-100">{st.title}</h3>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {section.bullets && (
                  <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="text-emerald-400 font-bold mt-0.5">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto pt-1">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-white/15 text-slate-200">
                          {section.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="py-2.5 pr-4 font-semibold whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/8 text-slate-300">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 pr-4 align-top ${
                                  cIdx === 0 ? 'font-medium text-slate-100' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.links && section.links.length > 0 && (
                  <ul className="space-y-2 pt-1 text-sm">
                    {section.links.map((lnk, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-2">
                        <ArrowRight className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                        <Link
                          to={lnk.to}
                          className="text-brand-300 hover:text-brand-200 underline underline-offset-2 font-medium"
                        >
                          {lnk.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Single mid-article AdSlot (disabled when ADS_ENABLED=false) */}
              {idx === midSectionIndex && <AdSlot slot="inContent" />}
            </div>
          ))}
        </div>

        {/* Relevant Tools Callout */}
        {article.relatedTools && article.relatedTools.length > 0 && (
          <section className="rounded-2xl bg-brand-500/[0.08] border border-brand-500/25 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-brand-300">
              <Wrench className="w-5 h-5 shrink-0" />
              <h2 className="font-display font-bold text-lg text-slate-100">
                Try these free browser-based tools
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {article.relatedTools.map((tool) => (
                <Link
                  key={tool.path}
                  to={tool.path}
                  className="p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:border-brand-400/50 transition-all group space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-100 group-hover:text-brand-300 transition-colors">
                      {tool.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-300 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        {article.faqs && article.faqs.length > 0 && (
          <FaqSection items={article.faqs} title="Frequently asked questions" />
        )}

        <AdSlot slot="belowResults" />

        {/* Related Articles */}
        <section className="space-y-4 pt-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <h2 className="font-display font-bold text-xl text-slate-100">More practical guides</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/blog/${r.slug}`}
                className="glass-card p-5 border border-white/10 hover:border-emerald-500/40 transition-all group space-y-2"
              >
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  {r.category}
                </span>
                <h3 className="text-sm font-bold text-slate-100 group-hover:text-emerald-300 transition-colors leading-snug">
                  {r.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}

