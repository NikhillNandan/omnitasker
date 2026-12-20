import { Link } from 'react-router-dom'
import { ShieldCheck, ServerOff } from 'lucide-react'
import SEO from '../components/layout/SEO'

export default function PrivacyPolicy() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy – OmniTasker',
      url: 'https://omnitasker.co.in/privacy-policy',
      description:
        'OmniTasker Privacy Policy explaining client-side file processing, cookies, Google AdSense advertising disclosures, opt-out options, and India DPDP Act 2023 alignment.',
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://omnitasker.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://omnitasker.co.in/privacy-policy' },
      ],
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-slate-300">
      <SEO
        title="Privacy Policy – OmniTasker (Cookies, AdSense & DPDP Act)"
        description="Read how OmniTasker handles data: zero server uploads for file tools, transparent cookies and Google AdSense disclosures, how to opt out of personalised ads, and DPDP Act 2023 rights."
        canonicalPath="/privacy-policy"
        schema={schemas}
      />

      <header className="space-y-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Effective &amp; Last Updated: December 20, 2026 | Applies to <strong>https://omnitasker.co.in</strong>
        </p>
      </header>

      <div className="glass-card p-6 sm:p-9 space-y-7 border border-white/10 text-sm leading-relaxed">
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-200">
          <ServerOff className="w-5 h-5 mt-0.5 shrink-0 text-emerald-400" />
          <p className="text-xs sm:text-sm">
            <strong>Key fact:</strong> All 12 file, PDF, image, QR, and JSON utilities on OmniTasker process your inputs locally inside your web browser memory. Your files are <strong>never uploaded to, stored on, or inspected by</strong> our servers.
          </p>
        </div>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            1. What information we handle (and what we do not collect)
          </h2>
          <p>
            <strong>Files you process in our tools:</strong> When you drop a PDF, Word file, Excel workbook, passport photo, signature, WiFi password, UPI ID, or JSON snippet into an OmniTasker tool, your browser reads and transforms the data locally via JavaScript, HTML5 Canvas, and client-side libraries. Those files are cleared from memory when you reset the tool or close the tab.
          </p>
          <p>
            <strong>Contact form messages:</strong> If you voluntarily submit a message through our <Link to="/contact" className="text-brand-300 hover:underline">Contact page</Link>, we receive only the name, email address, subject, and message text you provide, delivered via Web3Forms solely so we can reply to your inquiry.
          </p>
          <p>
            <strong>Standard hosting logs:</strong> Like most websites, our hosting/CDN provider automatically records standard technical server logs (such as IP address, browser user-agent, date/time, referring page, and requested URL path) for security, DDoS protection, and uptime diagnostics. These logs do not contain your local tool files.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            2. Cookies and similar browser technologies
          </h2>
          <p>
            Cookies are small text files stored in your browser. OmniTasker itself does not require user accounts, login cookies, or tracking profiles to run any utility. Third-party services described below (such as Google AdSense, when enabled) may store or read cookies, web beacons, or device identifiers in accordance with their own privacy policies.
          </p>
          <p>
            You can clear, block, or restrict cookies at any time through your browser settings (Chrome, Edge, Firefox, or Safari). Blocking advertising cookies will never stop OmniTasker’s file tools from working.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            3. Google AdSense &amp; third-party advertising disclosure
          </h2>
          <p>
            To keep OmniTasker free without subscriptions or paywalls, this website uses (or is configured to use upon approval) <strong>Google AdSense</strong> and third-party ad networks to display advertisements inside clearly marked content areas.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-300">
            <li>Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites on the internet.</li>
            <li>Google’s use of advertising cookies enables it and its partners to serve personalised ads based on visits to OmniTasker and/or other sites online.</li>
            <li>Advertising scripts never receive access to local documents, photos, signatures, spreadsheets, or JSON text processed inside your browser tools.</li>
            <li>Google may also collect non-personal interaction metrics (such as ad impressions and clicks) subject to <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-brand-300 underline hover:text-brand-200">Google’s Advertising Privacy Terms</a>.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            4. How to opt out of personalised advertising
          </h2>
          <p>You can control or opt out of personalised ads at any time using these official controls:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
            <li>Visit <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="text-brand-300 underline hover:text-brand-200">Google My Ad Center</a> to manage or disable personalised Google ads.</li>
            <li>Visit <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-brand-300 underline hover:text-brand-200">Digital Advertising Alliance (aboutads.info)</a> to opt out of participating third-party ad vendors.</li>
            <li>Adjust mobile ad tracking inside Android Settings → Google → Ads (or iOS Privacy &amp; Security → Tracking).</li>
            <li>Disable or restrict third-party cookies directly inside your browser privacy settings.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            5. Digital Personal Data Protection (DPDP) Act, 2023 (India)
          </h2>
          <p>
            OmniTasker respects the principles of India’s <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong>, including data minimisation and purpose limitation. Because our utilities operate locally inside your browser without uploading files, we do not collect, process, or store personal documents on our servers.
          </p>
          <p>
            For any personal information you voluntarily submit via our contact form or email (such as your name and email address to receive support), you may request access, correction, or deletion at any time by writing to <a href="mailto:omnitasker98@gmail.com" className="text-brand-300 font-mono hover:underline">omnitasker98@gmail.com</a>. We will act on verified requests promptly and withdraw correspondence upon request unless retention is required by law.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            6. External links
          </h2>
          <p>
            Our guides and tool documentation occasionally link to official external portals (such as ssc.gov.in, upsconline.nic.in, ibps.in, exams.nta.ac.in, and passportindia.gov.in) so you can verify live exam requirements directly. Once you leave OmniTasker, those websites’ own privacy policies govern your visit.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            7. Children’s privacy
          </h2>
          <p>
            OmniTasker does not knowingly collect personally identifiable information from children under the age of 13 (or under 18 without applicable parental/guardian consent under Indian law). If you believe a child has submitted personal details via our contact form, please email us immediately so we can delete that message.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-100">
            8. Changes to this policy &amp; contact details
          </h2>
          <p>
            We may revise this Privacy Policy as we add features or update advertising integrations. Any changes will appear on this page with an updated &ldquo;Last Updated&rdquo; date. For privacy questions or grievance inquiries, email{' '}
            <a href="mailto:omnitasker98@gmail.com" className="text-brand-300 font-mono font-semibold hover:underline">
              omnitasker98@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  )
}
