/**
 * Central site and advertising configuration for OmniTasker.
 * Flip ADS_ENABLED to true only AFTER Google AdSense approves the site.
 */
export const SITE_CONFIG = {
  name: 'OmniTasker',
  url: 'https://omnitasker.co.in',
  email: 'omnitasker98@gmail.com',
  author: 'OmniTasker',
  authorRole: 'Independent developer',
  locale: 'en_IN',
  ogImage: 'https://omnitasker.co.in/og-image.png',

  // Google AdSense configuration
  publisherId: 'pub-2706184219839816',
  adsenseClient: 'ca-pub-2706184219839816',
  ADS_ENABLED: false,
}

export const ADS_ENABLED = SITE_CONFIG.ADS_ENABLED
export const ADSENSE_CLIENT = SITE_CONFIG.adsenseClient

