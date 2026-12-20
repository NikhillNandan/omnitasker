import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Image,
  FileText,
  Code2,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Wrench,
  BookOpen,
  ShieldCheck,
} from 'lucide-react'

const TOOL_GROUPS = [
  {
    name: 'Govt Exams & Image',
    icon: Image,
    items: [
      { name: 'Govt Exam Photo & Sign Resizer', desc: 'UPSC, SSC, GATE, IBPS & NEET presets', path: '/govt-exam-photo-resizer' },
      { name: 'Custom Image Resizer', desc: 'Exact pixels, cm, mm, inches & formats', path: '/image-resizer' },
      { name: 'Background Remover', desc: 'Transparent PNG & white passport bg', path: '/background-remover' },
      { name: 'Image Compressor (KB)', desc: 'Reduce under 20KB, 50KB, 100KB', path: '/compress-image' },
    ],
  },
  {
    name: 'PDF & Documents',
    icon: FileText,
    items: [
      { name: 'PDF to Word (.docx)', desc: 'Extract editable Word text locally', path: '/pdf-to-word' },
      { name: 'Word to PDF', desc: 'Clean print-ready A4 PDF export', path: '/word-to-pdf' },
      { name: 'Excel / CSV to PDF', desc: 'Multi-sheet table PDF reports', path: '/excel-to-pdf' },
      { name: 'Images to PDF Maker', desc: 'Combine photos into an A4 PDF', path: '/pdf-maker' },
      { name: 'PDF Compressor', desc: 'Pack metadata & object streams locally', path: '/pdf-compressor' },
      { name: 'Merge PDF Files', desc: 'Reorder & join PDFs without quality loss', path: '/merge-pdf' },
    ],
  },
  {
    name: 'Utility & Dev Tools',
    icon: Code2,
    items: [
      { name: 'QR Code Generator', desc: 'Permanent URL, UPI & WiFi (PNG/SVG)', path: '/qr-generator' },
      { name: 'JSON Formatter & Validator', desc: 'Beautify, minify, sort keys & validate', path: '/json-formatter' },
    ],
  },
]

const POLICY_LINKS = [
  { name: 'Privacy Policy', desc: 'Client-side privacy, cookies & DPDP Act', path: '/privacy-policy' },
  { name: 'Terms of Service', desc: 'Usage rules, ownership & warranties', path: '/terms-of-service' },
  { name: 'Disclaimer', desc: 'Independent site & official exam notice policy', path: '/disclaimer' },
]

const ALL_TOOL_PATHS = TOOL_GROUPS.flatMap((g) => g.items.map((i) => i.path))
const ALL_POLICY_PATHS = POLICY_LINKS.map((p) => p.path)

export default function Navbar() {
  const [toolsOpen, setToolsOpen] = useState(false)
  const [policiesOpen, setPoliciesOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef(null)
  const toolsTimeoutRef = useRef(null)
  const policiesTimeoutRef = useRef(null)
  const location = useLocation()

  const isToolActive = ALL_TOOL_PATHS.includes(location.pathname)
  const isPolicyActive = ALL_POLICY_PATHS.includes(location.pathname)
  const isBlogActive = location.pathname.startsWith('/blog')

  useEffect(() => {
    setToolsOpen(false)
    setPoliciesOpen(false)
    setMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setToolsOpen(false)
        setPoliciesOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setToolsOpen(false)
        setPoliciesOpen(false)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
      if (toolsTimeoutRef.current) clearTimeout(toolsTimeoutRef.current)
      if (policiesTimeoutRef.current) clearTimeout(policiesTimeoutRef.current)
    }
  }, [])

  const openTools = () => {
    if (toolsTimeoutRef.current) clearTimeout(toolsTimeoutRef.current)
    setPoliciesOpen(false)
    setToolsOpen(true)
  }

  const closeToolsDelayed = () => {
    toolsTimeoutRef.current = setTimeout(() => setToolsOpen(false), 160)
  }

  const openPolicies = () => {
    if (policiesTimeoutRef.current) clearTimeout(policiesTimeoutRef.current)
    setToolsOpen(false)
    setPoliciesOpen(true)
  }

  const closePoliciesDelayed = () => {
    policiesTimeoutRef.current = setTimeout(() => setPoliciesOpen(false), 160)
  }

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/95 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="OmniTasker Home"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #6366f1, #10b981)' }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-100 group-hover:text-white transition-colors">
                Omni<span className="gradient-text">Tasker</span>
              </span>
              <span className="text-[10px] text-slate-400 -mt-1 hidden sm:block tracking-wide">
                Free In-Browser Tools &amp; Guides
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              Home
            </NavLink>

            {/* Unified Tools Dropdown (all 12 tools) */}
            <div
              className="relative"
              onMouseEnter={openTools}
              onMouseLeave={closeToolsDelayed}
            >
              <button
                type="button"
                aria-expanded={toolsOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setPoliciesOpen(false)
                  setToolsOpen((v) => !v)
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isToolActive || toolsOpen
                    ? 'text-white bg-white/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Wrench className="w-3.5 h-3.5 text-brand-400" />
                <span>Tools</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    toolsOpen ? 'rotate-180 text-brand-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {toolsOpen && (
                <div
                  role="menu"
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[720px] max-w-[92vw] rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl shadow-black/90 p-5 z-50 grid grid-cols-3 gap-5 ring-1 ring-white/10"
                >
                  {TOOL_GROUPS.map((group) => {
                    const GroupIcon = group.icon
                    return (
                      <div key={group.name} className="space-y-2.5">
                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 pb-2">
                          <GroupIcon className="w-3.5 h-3.5 text-brand-400" />
                          <span>{group.name}</span>
                        </div>
                        <div className="space-y-1">
                          {group.items.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              role="menuitem"
                              onClick={() => setToolsOpen(false)}
                              className={`block p-2 rounded-xl transition-colors ${
                                location.pathname === item.path
                                  ? 'bg-brand-500/20 border border-brand-500/40 text-white'
                                  : 'hover:bg-slate-800 text-slate-200 border border-transparent'
                              }`}
                            >
                              <div className="text-xs font-semibold leading-snug">{item.name}</div>
                              <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                                {item.desc}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <NavLink
              to="/blog"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                isBlogActive ? 'text-white bg-white/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>Blog</span>
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              Contact
            </NavLink>

            {/* Policies Dropdown (Privacy, Terms, Disclaimer) */}
            <div
              className="relative"
              onMouseEnter={openPolicies}
              onMouseLeave={closePoliciesDelayed}
            >
              <button
                type="button"
                aria-expanded={policiesOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setToolsOpen(false)
                  setPoliciesOpen((v) => !v)
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isPolicyActive || policiesOpen
                    ? 'text-white bg-white/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>Policies</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    policiesOpen ? 'rotate-180 text-brand-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {policiesOpen && (
                <div
                  role="menu"
                  className="absolute top-full right-0 mt-2 w-64 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl shadow-black/90 p-2.5 z-50 space-y-1 ring-1 ring-white/10"
                >
                  {POLICY_LINKS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      role="menuitem"
                      onClick={() => setPoliciesOpen(false)}
                      className={`block p-2.5 rounded-xl transition-colors ${
                        location.pathname === item.path
                          ? 'bg-brand-500/20 border border-brand-500/40 text-white'
                          : 'hover:bg-slate-800 text-slate-200 border border-transparent'
                      }`}
                    >
                      <div className="text-xs font-semibold leading-snug">{item.name}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/govt-exam-photo-resizer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-brand-500 hover:bg-brand-600 text-white transition-all shadow-md shadow-brand-500/20"
            >
              <span>Exam Photo Resizer</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/10 bg-slate-950 px-4 py-5 space-y-5 max-h-[82vh] overflow-y-auto"
        >
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-white/5 text-slate-100 text-sm font-semibold text-center"
            >
              Home
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-sm font-semibold text-center"
            >
              Blog &amp; Guides
            </Link>
          </div>

          {TOOL_GROUPS.map((group) => {
            const GroupIcon = group.icon
            return (
              <div key={group.name} className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
                  <GroupIcon className="w-4 h-4 text-brand-400" />
                  <span>{group.name}</span>
                </div>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-3 py-2.5 rounded-xl text-sm transition-colors ${
                          isActive
                            ? 'bg-brand-500/20 text-brand-200 font-semibold'
                            : 'text-slate-300 hover:bg-white/5'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="border-t border-white/10 pt-4 grid grid-cols-2 gap-2 text-xs text-slate-400">
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="p-2 hover:text-white">
              About Us
            </Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="p-2 hover:text-white">
              Contact
            </Link>
            <Link to="/privacy-policy" onClick={() => setMobileMenuOpen(false)} className="p-2 hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" onClick={() => setMobileMenuOpen(false)} className="p-2 hover:text-white">
              Terms of Service
            </Link>
            <Link to="/disclaimer" onClick={() => setMobileMenuOpen(false)} className="p-2 hover:text-white">
              Disclaimer
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
