import AdSlot from './AdSlot'

/**
 * Thin compatibility wrapper around AdSlot.
 * Keeps existing imports working while rendering nothing when ADS_ENABLED=false.
 */
export default function AdPlaceholder({ slot = 'leaderboard', adSlotId = '', className = '' }) {
  return <AdSlot slot={slot} adSlotId={adSlotId} className={className} />
}
