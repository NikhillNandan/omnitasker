import { Link } from 'react-router-dom'
import { Scale } from 'lucide-react'
import SEO from '../components/layout/SEO'

export default function TermsOfService() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Terms of Service – OmniTasker',
      url: 'https://omnitasker.co.in/terms-of-service',
      description: 'Terms of Service governing access to OmniTasker free online browser utilities and guides.',
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://omnitasker.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: 'https://omnitasker.co.in/terms-of-service' },
      ],
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-slate-300">
      <SEO
        title="Terms of Service – OmniTasker"
        description="Read the Terms of Service for using OmniTasker’s free browser-based PDF, image, exam photo, QR code, and JSON utilities."
        canonicalPath="/terms-of-service"
        schema={schemas}
      />

      <header className="space-y-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-brand-400 shadow-lg">
          <Scale className="w-6 h-6" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Terms of Service
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Effective &amp; Last Updated: December 20, 2026 | Governing <strong>https://omnitasker.co.in</strong>
        </p>
      </header>

      <div className="glass-card p-6 sm:p-9 space-y-6 border border-white/10 text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            1. Acceptance of terms
          </h2>
          <p>
            By visiting or using OmniTasker (<strong>omnitasker.co.in</strong>), you agree to these Terms of Service and our <Link to="/privacy-policy" className="text-brand-300 hover:underline">Privacy Policy</Link> and <Link to="/disclaimer" className="text-brand-300 hover:underline">Disclaimer</Link>. If you do not agree, please do not use the website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            2. Free licence to use our tools
          </h2>
          <p>
            OmniTasker grants you a free, non-exclusive, revocable permission to use our browser-based utilities for lawful personal, academic, and commercial tasks. No account registration or payment is required.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            3. Your content and intellectual property
          </h2>
          <p>
            Because tools run locally in your browser, you retain 100% ownership and responsibility for every file, image, document, or code snippet you process. We claim no rights over your files. The OmniTasker brand, original written guides, layout, and custom site code remain the property of OmniTasker and may not be scraped, copied wholesale, or republished without written permission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            4. Acceptable use
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
            <li>Do not use the website for unlawful purposes, fraud, forgery of official documents, or distribution of malware.</li>
            <li>Do not run automated scraping bots, denial-of-service attempts, or actions intended to interfere with site availability.</li>
            <li>Do not attempt to bypass security headers or exploit third-party advertising components.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            5. Official exam specifications &amp; user verification
          </h2>
          <p>
            Presets and articles discussing government exam photo/signature sizes (including UPSC, SSC, GATE, IBPS, SBI, NEET, PAN, and Passport Seva) are provided purely for convenience based on publicly available guidance. Recruitment boards update rules frequently. You remain solely responsible for verifying the exact requirements in the active official notification PDF and inspecting your downloaded file before final submission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            6. &ldquo;As-is&rdquo; service and limitation of liability
          </h2>
          <p>
            All utilities and written guides are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. Always keep backups of your original files before converting or compressing them. To the fullest extent permitted by applicable Indian law, OmniTasker is not liable for any indirect or consequential loss, rejected exam applications, corrupted unusual files, or interruptions in service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-100">
            7. Updates &amp; governing law
          </h2>
          <p>
            We may modify these terms from time to time; continued use after changes are posted constitutes acceptance of the revised terms. These terms are governed by the laws of India. Questions? Email{' '}
            <a href="mailto:omnitasker98@gmail.com" className="text-brand-300 font-mono hover:underline">
              omnitasker98@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  )
}
