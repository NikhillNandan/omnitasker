import { Link } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Wrench,
  ArrowRight,
  ExternalLink,
  ListOrdered,
} from 'lucide-react'
import FaqSection from '../ui/FaqSection'
import AdSlot from './AdSlot'

/**
 * ToolEditorialContent — Rich, human-written guide rendered below every tool UI.
 * Provides 500–800+ words of original en-IN guidance, per-exam specs (when provided),
 * tips & common mistakes, privacy explanation, 5–6 FAQs with FAQPage schema,
 * and internal links to 3 related tools and 2 related blog posts.
 */
export default function ToolEditorialContent({ guide }) {
  if (!guide) return null

  return (
    <article className="mt-12 space-y-8 text-slate-300">
      {/* Below-tool AdSlot (disabled while ADS_ENABLED=false) */}
      <AdSlot slot="belowResults" />

      {/* Intro: What it does & who it is for */}
      <section className="glass-card p-6 sm:p-8 border border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/8 text-xs text-slate-400">
          <span>
            By{' '}
            <Link to="/about" className="text-slate-100 font-semibold hover:text-brand-300 underline decoration-white/20 underline-offset-2">
              {guide.author || 'OmniTasker'}
            </Link>{' '}
            <span className="text-slate-400">({guide.authorRole || 'Independent developer'})</span>
          </span>
          <span>
            Last reviewed: <strong className="text-emerald-300">{guide.lastReviewed || 'December 2026'}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-brand-400 shrink-0" />
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-100">
            {guide.overviewHeading}
          </h2>
        </div>
        {guide.overviewParagraphs.map((p, idx) => (
          <p key={idx} className="text-sm text-slate-300 leading-relaxed">
            {p}
          </p>
        ))}
        {guide.whoIsItFor && guide.whoIsItFor.length > 0 && (
          <div className="pt-2">
            <h3 className="font-semibold text-sm text-slate-100 mb-2">
              Who uses this tool most often?
            </h3>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {guide.whoIsItFor.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 bg-white/[0.03] border border-white/8 rounded-xl p-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Step-by-step */}
      <section className="glass-card p-6 sm:p-8 border border-white/10 space-y-4">
        <div className="flex items-center gap-2.5">
          <ListOrdered className="w-5 h-5 text-emerald-400 shrink-0" />
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-100">
            {guide.stepsHeading || 'Step-by-step guide'}
          </h2>
        </div>
        <ol className="space-y-3">
          {guide.steps.map((step, idx) => (
            <li
              key={idx}
              className="flex gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/8"
            >
              <span className="w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-slate-100">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Optional Exam Specifications (used on Govt Exam Photo & Signature Resizer) */}
      {guide.examSections && guide.examSections.length > 0 && (
        <section className="glass-card p-6 sm:p-8 border border-white/10 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-100">
              Official photo and signature requirement guide (India)
            </h2>
            <p className="text-xs sm:text-sm text-amber-200/95 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 leading-relaxed">
              <strong>Always follow the official notification:</strong> Recruitment boards periodically revise photo dimensions, live-capture rules, Name &amp; Date stamps, and KB ceilings between exam cycles. The tables below were last verified in <strong>{guide.lastReviewed || 'December 2026'}</strong> against publicly published official guidelines—always confirm the exact numbers inside the active notification PDF for your exam year before clicking final submit.
            </p>
          </div>
          <div className="grid gap-4">
            {guide.examSections.map((exam, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-slate-100">
                      {exam.name}
                    </h3>
                    {exam.lastVerified && (
                      <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 mt-1">
                        Last verified: {exam.lastVerified}
                      </span>
                    )}
                  </div>
                  {exam.officialUrl && (
                    <a
                      href={exam.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-brand-300 hover:text-brand-200 font-medium underline underline-offset-2"
                    >
                      <span>{exam.officialLabel || 'Official portal'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{exam.summary}</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="py-2 pr-4 font-semibold">Document</th>
                        <th className="py-2 pr-4 font-semibold">Dimensions / Ratio</th>
                        <th className="py-2 pr-4 font-semibold">File Size</th>
                        <th className="py-2 font-semibold">Format &amp; Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      {exam.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          <td className="py-2.5 pr-4 font-medium text-slate-100 whitespace-nowrap">
                            {row.doc}
                          </td>
                          <td className="py-2.5 pr-4">{row.dimensions}</td>
                          <td className="py-2.5 pr-4 whitespace-nowrap">{row.size}</td>
                          <td className="py-2.5 text-slate-300">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional AdSlot between editorial sections (hidden when ADS_ENABLED=false) */}
      <AdSlot slot="inContent" />

      {/* Tips & Common Mistakes */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <h2 className="font-display font-bold text-lg text-slate-100">
              Practical tips for best results
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {guide.tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-6 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-amber-400">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <h2 className="font-display font-bold text-lg text-slate-100">
              Common mistakes to avoid
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {guide.mistakes.map((mistake, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-400 font-bold mt-0.5">•</span>
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Privacy Explanation */}
      <section className="rounded-2xl bg-emerald-500/[0.07] border border-emerald-500/25 p-6 sm:p-7 space-y-2.5">
        <div className="flex items-center gap-2 text-emerald-300">
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <h2 className="font-display font-bold text-lg text-emerald-200">
            How OmniTasker protects your privacy
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
          {guide.privacyText}
        </p>
      </section>

      {/* FAQs */}
      <FaqSection
        items={guide.faqs}
        title={guide.faqHeading || 'Frequently asked questions'}
      />

      {/* Related Tools & Guides */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 border border-white/10 space-y-4">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-brand-400 shrink-0" />
            <h2 className="font-display font-bold text-lg text-slate-100">Related tools</h2>
          </div>
          <ul className="space-y-2.5">
            {guide.relatedTools.map((tool) => (
              <li key={tool.path}>
                <Link
                  to={tool.path}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/8 hover:border-brand-500/40 hover:bg-white/[0.06] transition-all group"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-100 group-hover:text-brand-300 transition-colors">
                      {tool.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{tool.desc}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-brand-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-6 border border-white/10 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400 shrink-0" />
            <h2 className="font-display font-bold text-lg text-slate-100">Related guides</h2>
          </div>
          <ul className="space-y-2.5">
            {guide.relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/8 hover:border-emerald-500/40 hover:bg-white/[0.06] transition-all group"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors">
                      {post.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{post.desc}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
