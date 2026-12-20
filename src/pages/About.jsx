import { Link } from 'react-router-dom'
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Mail,
  FileText,
  Image as ImageIcon,
  Code2,
} from 'lucide-react'
import SEO from '../components/layout/SEO'

export default function About() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About OmniTasker',
      url: 'https://omnitasker.co.in/about',
      description:
        'About OmniTasker: built and maintained by an independent developer based in India offering browser-based PDF, image, and government exam photo utilities with zero file uploads.',
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'OmniTasker',
      url: 'https://omnitasker.co.in/',
      email: 'omnitasker98@gmail.com',
      description:
        'Independent browser-based utility site for Indian students, job applicants, small businesses, and developers.',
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
        title="About OmniTasker – Independent Developer, Editorial Policy & Privacy"
        description="OmniTasker is built and maintained by an independent developer in India. Read how the browser-based tools work, why the guides can be trusted, and how errors are corrected."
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
          Free, browser-based PDF, image, and exam photo utilities built and maintained by an independent developer in India.
        </p>
      </header>

      <div className="glass-card p-6 sm:p-10 space-y-8 border border-white/10 text-sm leading-relaxed">
        {/* About the creator (150–250 words, avoids first-person plural) */}
        <section className="space-y-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            About the creator
          </h2>
          <p>
            OmniTasker is built and maintained by an independent developer based in India. The developer is a computer science graduate-to-be who also builds websites and wanted a simpler, safer way to handle routine online document and image work.
          </p>
          <p>
            The site started out of a very ordinary frustration. While filling government exam and admission forms, photo and signature uploads kept getting rejected for small technical reasons: a JPG landing a couple of kilobytes over the cap, a wrong width-to-height ratio, or a greyish phone shadow behind black ink on white paper. Searching for a quick fix mostly led to two annoying options—websites that uploaded personal IDs, marksheets, and signatures to remote servers, or tools cluttered with paywalls, watermarks, login walls, and pop-up ads.
          </p>
          <p>
            OmniTasker takes the opposite approach. Every utility on this site runs directly inside the web browser on the visitor’s own phone or computer. Files are processed locally in memory and are never uploaded to OmniTasker’s servers, so private documents stay on the device that opened them. No account, subscription, or watermark sits in the way of a download.
          </p>
          <p>
            The site continues to grow steadily as a practical project alongside ongoing studies and web development work, focusing on clear tools and honest guides written for Indian students and job applicants.
          </p>
        </section>

        {/* Core Pillars */}
        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm">Browser-Only Processing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              PDFs, Excel sheets, Word documents, photos, and signatures stay inside browser memory with zero file uploads.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm">Open Web Libraries</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Powered by `pdfjs-dist`, `pdf-lib`, `mammoth`, `xlsx`, `jspdf`, `qrcode`, `browser-image-compression`, and HTML5 Canvas.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-100 text-sm">Honest About Limits</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Each guide states plainly what the code does—for example, scanned PDFs needing OCR and colour-based cutouts rather than AI.
            </p>
          </div>
        </div>

        {/* Why you can trust these guides */}
        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            Why you can trust these guides
          </h2>
          <ul className="space-y-2.5 text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Checked against official notifications:</strong> Exam upload specifications for SSC, UPSC, IBPS, SBI, GATE, NEET, JEE, PAN, and Indian passports are checked against publicly available official notices and portals rather than copied blindly from old blogs.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Visible “Last verified” dates:</strong> Every exam guide and preset section displays the month and year it was last checked so readers immediately know how fresh the reference is.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Direct links to official portals:</strong> Every exam page links straight to the relevant official website—such as `ssc.gov.in`, `upsconline.nic.in`, `ibps.in`, `sbi.co.in`, `gate2027.iitm.ac.in`, `nta.ac.in`, and `passportindia.gov.in`—so applicants can verify the active notification PDF directly.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Corrections reported and dated:</strong> Readers who spot an outdated rule, broken link, or factual error can email{' '}
                <a href="mailto:omnitasker98@gmail.com" className="text-brand-300 underline font-mono">
                  omnitasker98@gmail.com
                </a>
                . Verified corrections are updated on the page with a fresh review date.
              </span>
            </li>
          </ul>
        </section>

        {/* Content and editorial policy */}
        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            Content and editorial policy
          </h2>
          <p>
            Every guide on OmniTasker is written to help a reader finish a specific task accurately without filler, clickbait, or invented numbers. Where an exam board changes pixel ranges, live-capture rules, or KB limits from cycle to cycle, the guide marks reference figures as typical and instructs the reader to follow the current official notification PDF.
          </p>
          <p>
            File-size examples and tool limitations quoted in articles reflect real local tests against the actual code powering this site. Dates are never backdated: a page’s review date changes only when content is genuinely checked or updated.
          </p>
          <p>
            OmniTasker is completely independent and is not affiliated with UPSC, SSC, NTA, IBPS, SBI, any IIT/IISc GATE organising committee, Protean (NSDL), UTIITSL, Passport Seva, or any government department.
          </p>
        </section>

        {/* How we handle your files */}
        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
            How we handle your files
          </h2>
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-2 text-emerald-100 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>No server uploads for any utility:</strong> When a file is dropped into PDF to Word, Word to PDF, Excel to PDF, Images to PDF Maker, PDF Compressor, Merge PDF, Govt Exam Photo Resizer, Image Resizer, Background Remover, Image Compressor, QR Generator, or JSON Formatter, the browser reads and processes it locally using JavaScript and HTML5 Canvas APIs.
            </p>
            <p>
              Zero bytes of your document, photograph, signature, spreadsheet, UPI ID, or JSON payload are transmitted to OmniTasker servers. Closing or refreshing the browser tab clears working memory automatically. Standard hosting logs, cookies, and voluntary contact-form messages are detailed in the{' '}
              <Link to="/privacy-policy" className="underline text-emerald-200 hover:text-white font-semibold">
                Privacy Policy
              </Link>.
            </p>
          </div>
        </section>

        {/* Reporting an error */}
        <section className="space-y-3 pt-4 border-t border-white/10">
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-xs sm:text-sm text-amber-100">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p>
              <strong>Found an error or outdated exam rule?</strong> Send the page link and official source reference to{' '}
              <a href="mailto:omnitasker98@gmail.com" className="text-amber-200 underline font-mono">
                omnitasker98@gmail.com
              </a>{' '}
              or use the <Link to="/contact" className="text-emerald-300 underline">Contact page</Link>. Please do not attach private ID cards, marksheets, or signatures.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-xs text-slate-400 pt-2">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-brand-300 font-semibold text-sm">
                <FileText className="w-4 h-4" />
                <span>PDF &amp; Documents</span>
              </div>
              <p>PDF to Word, Word to PDF, Excel/CSV to PDF, Images to PDF, PDF Compressor, and Merge PDF.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
                <ImageIcon className="w-4 h-4" />
                <span>Exam &amp; Image Tools</span>
              </div>
              <p>Govt Exam Photo &amp; Sign Resizer, Custom Image Resizer, Background Remover, and Image Compressor.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm">
                <Code2 className="w-4 h-4" />
                <span>Dev Tools &amp; Guides</span>
              </div>
              <p>Static QR Generator, local JSON Formatter &amp; Validator, and 20 original guides.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/blog" className="btn-secondary text-xs">
              <BookOpen className="w-4 h-4" />
              <span>Browse 20 Practical Guides</span>
            </Link>
            <Link to="/contact" className="btn-primary text-xs">
              <Mail className="w-4 h-4" />
              <span>Contact OmniTasker</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
