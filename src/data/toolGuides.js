import { TOOL_GUIDES_PDF } from './toolGuidesPdf.js'
import { TOOL_GUIDES_IMAGE_DEV } from './toolGuidesImageDev.js'
import { TOOL_GUIDE_EXPANSIONS } from './toolGuideExpansions.js'

const RAW_TOOL_GUIDES = {
  ...TOOL_GUIDES_PDF,
  ...TOOL_GUIDES_IMAGE_DEV,
}

export const TOOL_GUIDES = Object.fromEntries(
  Object.entries(RAW_TOOL_GUIDES).map(([id, guide]) => {
    const extra = TOOL_GUIDE_EXPANSIONS[id]
    return [
      id,
      {
        ...guide,
        lastReviewed: 'December 2026',
        author: 'OmniTasker',
        authorRole: 'Independent developer',
        overviewParagraphs: extra ? [...guide.overviewParagraphs, ...extra] : guide.overviewParagraphs,
      },
    ]
  })
)

export const TOOL_GUIDE_LIST = Object.values(TOOL_GUIDES)

export function getToolGuide(id) {
  return TOOL_GUIDES[id] || null
}

export function buildToolSchemas(guide, categoryName = 'PDF & Document Tools') {
  if (!guide) return []
  const pageUrl = `https://omnitasker.co.in${guide.path}`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: guide.title.split('–')[0].trim(),
      url: pageUrl,
      description: guide.description,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: 'en-IN',
      browserRequirements: 'Requires JavaScript enabled modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://omnitasker.co.in/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: categoryName,
          item: 'https://omnitasker.co.in/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: guide.title.split('–')[0].trim(),
          item: pageUrl,
        },
      ],
    },
  ]
}
