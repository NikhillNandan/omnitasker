import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Search, Calendar, Clock, ArrowRight, User } from 'lucide-react'
import SEO from '../components/layout/SEO'
import AdSlot from '../components/layout/AdSlot'
import { ALL_ARTICLES, BLOG_CATEGORIES } from '../data/blog'

export default function BlogIndex() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_ARTICLES.filter((article) => {
      const catMatch = activeCategory === 'All' || article.category === activeCategory
      if (!catMatch) return false
      if (!q) return true
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      )
    })
  }, [activeCategory, query])

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'OmniTasker Blog & Practical Guides',
      url: 'https://omnitasker.co.in/blog',
      description:
        'Practical, step-by-step guides for Indian students, job applicants, small businesses, and developers covering exam photo resizing, PDF workflows, UPI QR codes, JSON formatting, and digital privacy.',
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://omnitasker.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Blog & Guides', item: 'https://omnitasker.co.in/blog' },
      ],
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-fade-in">
      <SEO
        title="Blog & Practical Guides – Exam Photos, PDF Tips & Privacy | OmniTasker"
        description="Read 20 original step-by-step guides for Indian students, job applicants, small business owners, and developers: SSC/UPSC/IBPS/GATE photo uploads, image KB compression, PDF tools, UPI QR codes, and JSON debugging."
        keywords="omnitasker blog, ssc photo guide, upsc otr photo requirements, reduce image size 20kb 50kb, compress pdf guide, pdf to word formatting, upi qr code guide, json errors guide"
        canonicalPath="/blog"
        schema={schemas}
      />

      {/* Header */}
      <header className="text-center max-w-3xl mx-auto space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{ALL_ARTICLES.length} Original Guides by OmniTasker · Independent developer</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight leading-tight">
          Practical Guides &amp; <span className="gradient-text">How-To Articles</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Clear, honest walkthroughs for Indian students, government exam applicants, small business owners, and developers—no fluff, no filler, and direct links to browser-based tools.
        </p>

        {/* Search */}
        <div className="max-w-lg mx-auto pt-2 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 mt-1" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (e.g. SSC, 20KB, UPI, JSON, merge PDF)…"
            aria-label="Search blog guides"
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900/90 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-brand-500 text-white shadow-md'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <AdSlot slot="leaderboard" />

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center border border-white/10 space-y-3">
          <p className="text-slate-200 font-semibold text-sm">
            No guides match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setActiveCategory('All')
            }}
            className="text-xs text-brand-400 hover:underline font-semibold cursor-pointer"
          >
            Reset search and category filters
          </button>
        </div>
      ) : (
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="glass-card p-6 border border-white/10 hover:border-brand-500/40 hover:bg-white/[0.06] transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/30 font-semibold">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-slate-100 group-hover:text-brand-300 transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-white/8 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-500" />
                    <span>{article.author} · Independent developer</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    {article.publishedDate}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-brand-300 group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  )
}

