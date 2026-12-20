import { useEffect, useRef } from 'react'
import { ADS_ENABLED, ADSENSE_CLIENT } from '../../config/siteConfig'

/**
 * AdSlot — Reusable, CLS-safe Google AdSense container.
 *
 * Disabled globally behind SITE_CONFIG.ADS_ENABLED (currently false).
 * When disabled, returns null so no empty dashed boxes appear during review.
 * When enabled after AdSense approval:
 * - Reserves exact minimum height to prevent Cumulative Layout Shift (CLS)
 * - Labels container clearly as "Advertisement" to avoid accidental clicks
 * - Never place more than 3 AdSlot instances on a page
 * - Never place inside or overlapping interactive tool controls
 */
const SLOT_VARIANTS = {
  leaderboard: {
    container: 'w-full max-w-[728px] mx-auto min-h-[112px]',
    adHeight: '90px',
    format: 'horizontal',
  },
  inContent: {
    container: 'w-full max-w-[728px] mx-auto min-h-[272px]',
    adHeight: '250px',
    format: 'auto',
  },
  belowResults: {
    container: 'w-full max-w-[728px] mx-auto min-h-[112px]',
    adHeight: '90px',
    format: 'auto',
  },
  rectangle: {
    container: 'w-full max-w-[336px] mx-auto min-h-[302px]',
    adHeight: '280px',
    format: 'rectangle',
  },
  // Legacy alias kept for compatibility with existing imports
  downloadZone: {
    container: 'w-full max-w-[728px] mx-auto min-h-[112px]',
    adHeight: '90px',
    format: 'auto',
  },
}

export default function AdSlot({
  slot = 'inContent',
  adSlotId = '',
  className = '',
}) {
  const insRef = useRef(null)
  const initializedRef = useRef(false)

  useEffect(() => {
    if (!ADS_ENABLED || !adSlotId || initializedRef.current) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      initializedRef.current = true
    } catch {
      // AdSense script blocked or not yet loaded
    }
  }, [adSlotId])

  // Stay completely hidden until site is approved and ADS_ENABLED is flipped to true
  if (!ADS_ENABLED) {
    return null
  }

  const variant = SLOT_VARIANTS[slot] || SLOT_VARIANTS.inContent

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 rounded-2xl border border-white/10 bg-white/[0.02] px-3 py-2 flex flex-col items-center justify-center overflow-hidden ${variant.container} ${className}`}
    >
      <span className="text-[10px] uppercase tracking-widest text-slate-500 mb-1.5 select-none">
        Advertisement
      </span>
      <ins
        ref={insRef}
        className="adsbygoogle block w-full"
        style={{ minHeight: variant.adHeight }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={adSlotId || undefined}
        data-ad-format={variant.format}
        data-full-width-responsive="true"
      />
    </aside>
  )
}

