import { Link, useLocation } from 'react-router-dom'
import { Home, ChevronRight } from 'lucide-react'
import { getArticleBySlug } from '../../data/blog'

const ROUTE_CONFIG = {
  '/pdf-to-word': { name: 'PDF to Word Converter', category: 'PDF & Documents' },
  '/word-to-pdf': { name: 'Word to PDF Converter', category: 'PDF & Documents' },
  '/excel-to-pdf': { name: 'Excel to PDF Converter', category: 'PDF & Documents' },
  '/pdf-maker': { name: 'Images to PDF Maker', category: 'PDF & Documents' },
  '/pdf-compressor': { name: 'PDF Compressor', category: 'PDF & Documents' },
  '/merge-pdf': { name: 'Merge PDF Documents', category: 'PDF & Documents' },
  '/govt-exam-photo-resizer': { name: 'Govt Exam Photo & Sign Resizer', category: 'Image & Exam Tools' },
  '/image-resizer': { name: 'Custom Image Resizer', category: 'Image & Exam Tools' },
  '/background-remover': { name: 'Background Remover', category: 'Image & Exam Tools' },
  '/compress-image': { name: 'Image Compressor', category: 'Image & Exam Tools' },
  '/qr-generator': { name: 'QR Code Generator', category: 'Utility & Dev Tools' },
  '/json-formatter': { name: 'JSON Formatter & Validator', category: 'Utility & Dev Tools' },
  '/blog': { name: 'Blog & Practical Guides', category: null },
  '/about': { name: 'About OmniTasker', category: 'Company' },
  '/contact': { name: 'Contact Us', category: 'Support' },
  '/privacy-policy': { name: 'Privacy Policy', category: 'Legal' },
  '/terms-of-service': { name: 'Terms of Service', category: 'Legal' },
  '/disclaimer': { name: 'Disclaimer', category: 'Legal' },
}

export default function Breadcrumbs() {
  const location = useLocation()
  const path = location.pathname.toLowerCase().replace(/\/+$/, '') || '/'

  if (path === '/') return null

  const isBlogArticle = path.startsWith('/blog/')
  const slug = isBlogArticle ? path.replace('/blog/', '') : null
  const article = slug ? getArticleBySlug(slug) : null

  const routeInfo = isBlogArticle
    ? { name: article ? article.title : 'Guide', category: 'Blog', categoryPath: '/blog' }
    : ROUTE_CONFIG[path] || {
        name: path.replace(/^\//, '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        category: 'Tools',
      }

  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full border-b border-white/5 bg-slate-950/40 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs text-slate-400">
          <li className="flex items-center">
            <Link
              to="/"
              className="flex items-center gap-1 hover:text-white transition-colors text-slate-400 group"
            >
              <Home className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-400 transition-colors" />
              <span className="font-medium">Home</span>
            </Link>
          </li>

          {routeInfo.category && (
            <>
              <li className="flex items-center text-slate-600" aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li className="flex items-center">
                {routeInfo.categoryPath ? (
                  <Link
                    to={routeInfo.categoryPath}
                    className="hover:text-white transition-colors font-medium"
                  >
                    {routeInfo.category}
                  </Link>
                ) : (
                  <span className="text-slate-400 font-medium">{routeInfo.category}</span>
                )}
              </li>
            </>
          )}

          <li className="flex items-center text-slate-600" aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>

          <li
            className="flex items-center text-slate-200 font-semibold truncate max-w-[240px] sm:max-w-md"
            aria-current="page"
          >
            {routeInfo.name}
          </li>
        </ol>
      </div>
    </nav>
  )
}
