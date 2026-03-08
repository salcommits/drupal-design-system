import { simpleHeroBannerStyles } from '@/components/global/hero-banners/simple-hero-banner/styles/simple-hero-banner'

interface Theme {
  gradientOverlayDark: {
    'left to right': string
  }
}

type GetBackgroundFunction = (theme: Theme) => string

describe('simpleHeroBannerStyles', () => {
  it('should correctly apply the gradient background from the theme', () => {
    const mockTheme: Theme = {
      gradientOverlayDark: {
        'left to right': 'linear-gradient(to right, #000, #FFF)',
      },
    }

    const getBackground: GetBackgroundFunction = simpleHeroBannerStyles[
      'simple-hero-banner'
    ]['.simple-hero-banner-text'].background[1] as GetBackgroundFunction
    const result = getBackground(mockTheme)

    expect(result).toBe('linear-gradient(to right, #000, #FFF)')
  })
})
