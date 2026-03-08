import {
  primary,
  secondary,
  base,
  feedback,
  gradients,
  gradientOverlayLight,
  gradientOverlayDark,
  tints as tintPalette,
} from '@/base/atoms/colour/styles/colour'
import { generateColourTints } from '@/base/atoms/colour/utils/colour'
import {
  typography,
  fontWeights,
} from '@/base/atoms/typography/styles/typography'
import { createTextStyleVariants } from '@/base/atoms/typography/utils/typography'
import { radius } from '@/base/atoms/radius/styles/radius'
import { spacing } from '@/base/atoms/spacing/styles/spacing'
import { shadows } from '@/base/atoms/shadows/styles/shadows'
import { buttons } from '@/base/molecules/buttons/styles/buttons'
import {
  ThemeUIContextValue,
  useThemeUI,
  ColorModesScale,
} from '@theme-ui/core'
import { makeTheme, makeColorsScale } from '@theme-ui/css/utils'
import { navigationItems } from '@/base/molecules/navigation-items/styles/navigation-items'
import { carouselLines } from '@/base/molecules/carousel-lines/styles/carousel-lines'
import { categoryTags } from '@/base/molecules/category-tags/styles/category-tags'
import { arrowsButtons } from '@/base/molecules/arrows-buttons/styles/arrows-buttons'
import {
  languageSwitcher,
  languageSwitcherButton,
  languageSwitcherLink,
} from '@/base/molecules/language-switcher/styles/language-switcher'
import {
  paginationEllipsis,
  paginationNumbers,
} from '@/base/molecules/pagination-numbers/styles/pagination-numbers'
import { accordionIndividual } from '@/base/molecules/accordion-individual/styles/accordion-individual'
import { statFullItem } from '@/base/molecules/stat-full/styles/stat-full'
import { statSimpleItem } from '@/base/molecules/stat-simple/styles/stat-simple'
import { navigationStyles } from '@/base/molecules/header/styles/header'
import { baseFooterStyles } from '@/components/footers/simple/styles/simple'
import { fullWidthPageBannerStyles } from '@/components/global/page-banners/full-width-page-banner/styles/full-width-page-banner'
import { simpleHeroBannerStyles } from '@/components/global/hero-banners/simple-hero-banner/styles/simple-hero-banner'
import { breadcrumbItem } from '@/base/molecules/breadcrumb-item/styles/breadcrumb-item'
import { breadcrumbCollection } from '@/base/molecules/breadcrumb-collection/styles/breadcrumb-collection'
import { expandableContent } from '@/base/molecules/expandable-content/styles/expandable-content'
import { introText } from '@/base/molecules/intro-text/styles/intro-text'
import { tabsArrow } from '@/base/molecules/tabs-arrow/styles/tabs-arrow'
import { tabsItem } from '@/base/molecules/tabs-item/styles/tabs-item'
import { tabsCollection } from '@/base/molecules/tabs-collection/styles/tabs-collection'
import { signpostItem } from '@/base/molecules/signpost/styles/signpost'
import { copyrightStyles } from '@/base/molecules/copyright/styles/copyright'
import { footerNavigationStyles } from '@/base/molecules/footer-navigation/styles/footer-navigation'
import { socialLinkStyles } from '@/base/molecules/social-link/styles/social-link'
import { linkStyles } from '@/base/atoms/interactive-typography/styles/interactive-typography'
import { navigationCollection } from '@/base/molecules/navigation-collection/styles/navigation-collection'
import { statsRow } from '@/base/molecules/stats-row/styles/stats-row'
import { fullWidthLargeQuoteStyles } from '@/components/body-content/quote/full-width-large-quote/styles/full-width-large-quote'
import { quoteImageStyles } from '@idx/design-system/components/body-content/quote/quote-image/styles/quote-image'
import { quoteTextStyles } from '@idx/design-system/base/molecules/quote-text/styles/quote-text'
import { textMediaStyles } from '@idx/design-system/components/body-content/text-media/text-media/styles/text-media'
import { simplePageBannerStyles } from '@/components/global/page-banners/simple-page-banner/styles/simple-page-banner'
import { captionStyles } from '@idx/design-system/base/molecules/caption/styles/caption'
import { multipleSignpostStyles } from '@/components/signposts/signpost-combinations/multiple-signposts/styles/multiple-signposts'
import { introTextStyles } from '@idx/design-system/components/body-content/standard-text/intro-text/styles/intro-text'
import { footerSignpost } from '@/base/molecules/footer-signpost/styles/footer-signpost'
import { bodyLink } from '@/base/molecules/body-link/styles/body-link'
import { newsItem } from '@idx/design-system/base/molecules/news-item/styles/news-item'
import { newsListings } from '@idx/design-system/components/feeds/news-stories/news-listings/styles/news-listings'
import { tallFullWidthBannerStyles } from '@/components/global/page-banners/tall-full-width-banner/styles/tall-full-width-banner'
import { searchStyles } from '@/base/molecules/search/styles/search'
import { profileCardStyles } from '@/base/molecules/profile-card/styles/profile-card'
import { menuIntroStyles } from '@/base/molecules/menu-intro/styles/menu-intro'
import { menuItem } from '@/base/molecules/menu-item/styles/menu-item'

export type ExactTheme = typeof theme

interface ThemeCtxValue extends Omit<ThemeUIContextValue, 'theme'> {
  theme: typeof theme & { rawColors: ColorModesScale }
}

const tints = makeColorsScale(
  generateColourTints(tintPalette) as ColorModesScale,
)

export const useTheme = useThemeUI as unknown as () => ThemeCtxValue

const containers = {
  full: {
    width: '100%',
  },
  container: {
    width: '100%',
    maxWidth: '1600px',
  },
}

export const theme = makeTheme({
  space: {
    ...spacing,
  },
  // sizes: space,
  breakpoints: ['768px', '1024px', '1600px'],
  layout: {
    ...containers,
  },
  fontWeights,
  lineHeights: {
    ...spacing,
  },
  radii: {
    ...radius,
  },
  fonts: {},
  shadows,
  text: createTextStyleVariants(typography),
  colors: {
    primary,
    secondary,
    base,
    feedback,
    tints,
  },
  gradients,
  gradientOverlayLight,
  gradientOverlayDark,
  nextLink: {},
  buttons: {
    ...buttons,
    ...arrowsButtons,
    ...paginationNumbers,
    ...languageSwitcherButton,
    ...languageSwitcherLink,
  },
  links: {
    ...createTextStyleVariants(linkStyles),
    nav: {
      ...createTextStyleVariants(navigationItems),
    },
    'category-tags-light': {
      ...createTextStyleVariants(linkStyles).tag.default,
      ...categoryTags['category-tags-light'],
    },
    'category-tags-dark': {
      ...createTextStyleVariants(linkStyles).tag.default,
      ...categoryTags['category-tags-dark'],
    },
    ...arrowsButtons,
    ...paginationNumbers,
    ...paginationEllipsis,
  },
  ...tabsArrow,
  ...tabsItem,
  ...tabsCollection,
  zIndices: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900],
  ...languageSwitcher,
  ...carouselLines,
  headers: {
    simple: {
      ...navigationStyles,
    },
  },
  search: searchStyles,
  footer: {
    simple: baseFooterStyles,
  },
  ...fullWidthPageBannerStyles,
  ...simplePageBannerStyles,
  ...simpleHeroBannerStyles,
  ...fullWidthLargeQuoteStyles,
  ...quoteImageStyles,
  ...quoteTextStyles,
  ...textMediaStyles,
  ...introText,
  ...introTextStyles,
  ...accordionIndividual,
  ...statFullItem,
  ...signpostItem,
  ...footerSignpost,
  ...navigationCollection,
  ...statSimpleItem,
  ...bodyLink,
  ...breadcrumbItem,
  ...breadcrumbCollection,
  ...expandableContent,
  ...statsRow,
  ...profileCardStyles,
  ...captionStyles,
  ...multipleSignpostStyles,
  ...newsItem,
  ...newsListings,
  ...tallFullWidthBannerStyles,
  ...menuIntroStyles,
  ...menuItem,
  copyright: {
    base: copyrightStyles,
  },
  'footer-navigation': {
    base: footerNavigationStyles,
  },
  'social-links': {
    item: socialLinkStyles,
  },
  styles: {
    root: {
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
    },
  },
})

export default theme
