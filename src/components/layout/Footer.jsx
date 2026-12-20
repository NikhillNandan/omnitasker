import { Link } from 'react-router-dom'
import { Sparkles, Shield, Cpu, Lock, Mail } from 'lucide-react'

const TOOL_SECTIONS = [
  {
    title: 'Image & Exam Tools',
    links: [
      { name: 'Govt Exam Photo & Sign Resizer', path: '/govt-exam-photo-resizer' },
      { name: 'Custom Image Resizer', path: '/image-resizer' },
      { name: 'Background Remover', path: '/background-remover' },
      { name: 'Image Compressor (KB)', path: '/compress-image' },
    ],
  },
  {
    title: 'PDF & Document Tools',
    links: [
      { name: 'PDF to Word (.docx)', path: '/pdf-to-word' },
      { name: 'Word to PDF', path: '/word-to-pdf' },
      { name: 'Excel / CSV to PDF', path: '/excel-to-pdf' },
      { name: 'Images to PDF Maker', path: '/pdf-maker' },
      { name: 'PDF Compressor', path: '/pdf-compressor' },
      { name: 'Merge PDF Files', path: '/merge-pdf' },
    ],
  },
  {
    title: 'Dev, Guides & Legal',
    links: [
      { name: 'QR Code Generator', path: '/qr-generator' },
      { name: 'JSON Formatter & Validator', path: '/json-formatter' },
      { name: 'Blog & Practical Guides', path: '/blog' },
      { name: 'About Us', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
      { name: 'Terms of Service', path: '/terms-of-service' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20 bg-slate-950/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Top Trust Badges */}
        <div className="grid sm:grid-cols-3 gap-6 pb-10 mb-10 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                100% Client-Side
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">Files never leave your browser</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-400 shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Fast Local Speed
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">No upload queues or wait times</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-pink-400 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Free &amp; No Sign-Up
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">No watermarks, no accounts needed</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-2 space-y-4 pr-0 md:pr-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md"
                style={{ background: 'linear-gradient(135deg, #6366f1, #10b981)' }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-extrabold text-lg text-slate-100 tracking-tight">
                Omni<span className="gradient-text">Tasker</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Free browser-based utilities and practical guides for Indian students, competitive exam applicants, small businesses, and developers. Zero server uploads for file tools.
            </p>
            <a
              href="mailto:omnitasker98@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-mono transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>omnitasker98@gmail.com</span>
            </a>
          </div>

          {TOOL_SECTIONS.map((sec) => (
            <div key={sec.title} className="space-y-3">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                {sec.title}
              </h3>
              <ul className="space-y-2">
                {sec.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-8 border-t border-white/10 space-y-4">
          <p className="text-[11px] text-slate-500 leading-relaxed max-w-4xl">
            <strong className="text-slate-400">Independent Utility Notice:</strong> OmniTasker is not affiliated with UPSC, SSC, NTA, IBPS, SBI, IITs, NSDL/Protean, UTIITSL, or any government body. Always verify active exam specifications against the latest official notification PDF before submitting.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4 pt-1">
            <p>&copy; {new Date().getFullYear()} OmniTasker. All rights reserved.</p>
            <nav aria-label="Footer legal links" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
              <Link to="/about" className="hover:text-white transition-colors">About</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
