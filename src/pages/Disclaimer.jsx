import { Link } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import SEO from '../components/layout/SEO'

export default function Disclaimer() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Disclaimer – OmniTasker',
      url: 'https://omnitasker.co.in/disclaimer',
      description:
        'Disclaimer regarding OmniTasker’s independent status, government exam photo/signature presets, external official links, tool accuracy, and advertising.',
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://omnitasker.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Disclaimer', item: 'https://omnitasker.co.in/disclaimer' },
      ],
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-slate-300">
      <SEO
        title="Disclaimer – OmniTasker"
        description="Important disclaimer: OmniTasker is an independent tool website not affiliated with UPSC, SSC, NTA, IBPS, IITs, or any government body."
        canonicalPath="/disclaimer"
        schema={schemas}
      />

      <header className="space-y-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-lg">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Disclaimer
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Last Updated: December 20, 2026 | Applies to <strong>https://omnitasker.co.in</strong>
        </p>
      </header>

      <div className="glass-card p-6 sm:p-9 space-y-6 border border-white/10 text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            1. Not affiliated with any government authority
          </h2>
          <p>
            <strong>OmniTasker is an independent, private utility website.</strong> We are <strong>not</strong> affiliated with, endorsed by, sponsored by, or connected in any way to the Union Public Service Commission (UPSC), Staff Selection Commission (SSC), National Testing Agency (NTA), Institute of Banking Personnel Selection (IBPS), State Bank of India (SBI), any IIT/IISc GATE organising committee, Protean (NSDL), UTIITSL, Passport Seva, or any central or state government department.
          </p>
          <p>
            Exam names, portal names, and trademarks mentioned in our presets and guides are used strictly for descriptive reference to help candidates locate the right file dimensions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            2. Accuracy of exam photo &amp; signature requirements
          </h2>
          <p>
            Recruitment boards and government portals frequently revise photo sizes, signature aspect ratios, live-capture rules, Name/Date stamp policies, and KB upload ceilings between exam cycles. While we make reasonable efforts to keep our presets and guides accurate and practical, we do not guarantee that any preset matches every active notification.
          </p>
          <p>
            Always read the latest official notification PDF on the concerned authority’s official website and verify your downloaded file before final submission and fee payment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            3. Tool output &amp; backup responsibility
          </h2>
          <p>
            Document conversion (such as PDF to Word, Word to PDF, and Excel to PDF), image compression, and background removal depend heavily on source file quality, fonts, embedded encodings, and browser capabilities. Always review your output carefully—especially numbers, dates, legal wording, certificates, and UPI IDs—before sharing, printing, or paying. Keep backups of your original files.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            4. External links &amp; advertising
          </h2>
          <p>
            Our guides include links to official external portals for your convenience. We do not control the availability or content of third-party sites. Any advertisements displayed through Google AdSense (once enabled) are served by Google and third-party advertisers; OmniTasker does not personally endorse every advertised product or service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            5. Report a correction
          </h2>
          <p>
            If you spot an outdated specification, broken link, or factual mistake anywhere on OmniTasker, please email us at{' '}
            <a href="mailto:omnitasker98@gmail.com" className="text-brand-300 font-mono hover:underline">
              omnitasker98@gmail.com
            </a>{' '}
            or write via our <Link to="/contact" className="text-emerald-400 hover:underline">Contact page</Link> and we will review and update it promptly.
          </p>
        </section>
      </div>
    </div>
  )
}

