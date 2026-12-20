import { Link } from 'react-router-dom'
import { Sparkles, ShieldCheck, Cpu, HeartHandshake, FileText, Image as ImageIcon, Code2, Mail, BookOpen } from 'lucide-react'
import SEO from '../components/layout/SEO'

export default function About() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About OmniTasker',
      url: 'https://omnitasker.co.in/about',
      description:
        'Learn who runs OmniTasker, why all 12 utilities are free, and how browser-based processing protects Indian students, job applicants, and professionals.',
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://omnitasker.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'About OmniTasker', item: 'https://omnitasker.co.in/about' },
      ],
    },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-slate-300">
      <SEO
        title="About OmniTasker – Mission, How Our Tools Work & Why They Are Free"
        description="Meet OmniTasker: an independent browser-based utility hub built for Indian students, competitive exam applicants, small businesses, and developers. Learn how our zero-upload architecture works."
        canonicalPath="/about"
        schema={schemas}
      />

      <header className="space-y-4 mb-10 text-center sm:text-left">
        <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 items-center justify-center text-white shadow-lg">
          <Sparkles className="w-6 h-6" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          About <span className="gradient-text">OmniTasker</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
          Practical, privacy-first browser utilities built for Indian students, job applicants, small businesses, and everyday web users.
        </p>
      </header>

      <div className="glass-card p-6 sm:p-10 space-y-8 border border-white/10 text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            Who runs OmniTasker?
          </h2>
          <p>
            <strong>OmniTasker</strong> (omnitasker.co.in) is built and maintained independently by the <strong>OmniTasker Team</strong>, a small India-based web engineering initiative focused on straightforward, everyday digital utilities. We started the project after seeing friends, younger siblings, and college students struggle repeatedly with the same headaches: cyber cafés charging for basic 20 KB photo resizes, free converter websites demanding credit cards after two downloads, and people having to upload sensitive Aadhaar, PAN, and marksheet scans to unknown overseas servers.
          </p>
          <p>
            Rather than building yet another login-gated cloud portal, we engineered a clean set of 12 fast browser tools paired with plain-English guides written specifically for Indian exams, office workflows, and small business needs.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            Our mission
          </h2>
          <p>
            Our mission is simple: <strong>make routine document and image tasks fast, private, and genuinely free without dark patterns</strong>. That means no surprise paywalls when you click Download, no forced email sign-ups, no "your file will be deleted in 1 hour" fine print, and clear honesty about tool limits and changing government exam notifications.
          </p>
        </section>

        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm">Zero Server Uploads</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your documents, photos, signatures, and spreadsheets stay inside your browser tab memory. We have no backend file-storage bucket holding copies of your work.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm">Modern Web Engines</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tools run directly on your device using proven open libraries including PDF.js, pdf-lib, Mammoth, SheetJS, jsPDF, qrcode, and HTML5 Canvas.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm">Built for Real Workflows</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every tool is paired with practical en-IN guides, honest troubleshooting notes, and official links so you get things right on the first attempt.
            </p>
          </div>
        </div>

        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            How our tools work under the hood
          </h2>
          <p>
            When you open a tool page on OmniTasker, your browser downloads lightweight JavaScript instructions for that specific utility (we code-split each route so pages stay quick on 4G mobile data). When you pick a PDF, Excel sheet, Word file, or image, the browser reads it locally through standard Web APIs (<code className="text-xs bg-white/10 px-1.5 py-0.5 rounded">FileReader</code>, <code className="text-xs bg-white/10 px-1.5 py-0.5 rounded">Canvas</code>, and <code className="text-xs bg-white/10 px-1.5 py-0.5 rounded">Blob</code>), executes the conversion or compression on your device CPU, and saves the result directly to your Downloads folder.
          </p>
          <p>
            Because your file never travels across the internet, processing is quick even on slow mobile connections—and you can double-check this yourself by toggling Airplane Mode after a tool page finishes loading.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            Why are all OmniTasker tools free?
          </h2>
          <p>
            Client-side architecture drastically reduces our infrastructure costs because we do not pay for expensive cloud conversion servers or terabytes of temporary file storage. Hosting static files, keeping code up to date, and maintaining guides still requires time and domain/hosting expenses. To cover those costs while keeping every tool 100% free with no account walls or watermarks, we plan to display clearly labelled, non-intrusive ads through Google AdSense in content areas—never overlapping tool buttons and never scanning your local files.
          </p>
        </section>

        <section className="space-y-4 pt-4 border-t border-white/10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            What you will find on OmniTasker
          </h2>
          <div className="grid sm:grid-cols-3 gap-4 text-xs text-slate-400">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-brand-300 font-semibold text-sm">
                <FileText className="w-4 h-4" />
                <span>PDF &amp; Documents</span>
              </div>
              <p>PDF to Word, Word to PDF, Excel/CSV to PDF, Images to PDF Maker, PDF Compressor, and Merge PDF.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
                <ImageIcon className="w-4 h-4" />
                <span>Exam &amp; Image Tools</span>
              </div>
              <p>Govt Exam Photo &amp; Signature Resizer (UPSC, SSC, GATE, IBPS, NEET), Custom Image Resizer, Background Remover, and KB Compressor.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm">
                <Code2 className="w-4 h-4" />
                <span>Utility &amp; Guides</span>
              </div>
              <p>Permanent UPI/WiFi/URL QR Generator, local JSON Formatter &amp; Validator, and 20 practical guides inside our Blog.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/blog" className="btn-secondary text-xs">
              <BookOpen className="w-4 h-4" />
              <span>Browse 20 Practical Guides</span>
            </Link>
            <Link to="/contact" className="btn-primary text-xs">
              <Mail className="w-4 h-4" />
              <span>Contact the Team</span>
            </Link>
          </div>
        </section>

        <section className="space-y-2 pt-4 border-t border-white/10">
          <h2 className="font-display text-lg font-bold text-slate-100">
            Reach us directly
          </h2>
          <p className="text-slate-400">
            Spotted a bug, outdated exam notice link, or tool idea? Email us at{' '}
            <a href="mailto:omnitasker98@gmail.com" className="text-brand-400 hover:underline font-mono">
              omnitasker98@gmail.com
            </a>{' '}
            or use the form on our <Link to="/contact" className="text-emerald-400 hover:underline">Contact page</Link>. We read every message and normally reply within 24–48 hours on working days.
          </p>
        </section>
      </div>
    </div>
  )
}
