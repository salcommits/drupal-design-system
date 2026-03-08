export const simpleHeroBannerStyles = {
  'simple-hero-banner': {
    position: 'relative',
    header: {
      zIndex: '5',
      width: '100%',
    },
    '.simple-hero-banner-image': {
      maxHeight: ['212px', '440px', 'unset'],
      position: 'relative',
      zIndex: 1,
    },
    '.simple-hero-banner-image img': {
      width: '100%',
      maxHeight: ['212px', '440px', 'unset'],
      objectFit: 'cover',
      objectPosition: 'center',
    },
    '.simple-hero-banner-text-flex': {
      gap: ['0', 'small2'],
    },
    '.offset': {
      gridColumn: [null, 'span 0', 'span 1'],
    },
    '.simple-hero-banner-text': {
      pt: ['unset'],
      pb: ['unset', 'medium4', 'medium1'],
      pl: ['unset', 'medium2', 'unset'],
      pr: ['unset', 'medium2', 'unset'],
      position: [null, 'absolute'],
      top: ['unset', 0],
      left: ['unset', 0],
      right: ['unset', 0],
      bottom: ['unset', 0],
      zIndex: 1,
      background: [
        'unset',
        (t: { gradientOverlayDark: { 'left to right': string } }) =>
          t.gradientOverlayDark['left to right'],
      ],
    },
    '.simple-hero-banner-text .container': {
      height: '100%',
    },
    '.simple-hero-banner-text-grid': {
      height: '100%',
    },
    '.simple-hero-banner-text h1, h2, h3, h4, h5, p': {
      color: ['base.1', 'base.5'],
    },
    'simple-hero-banner-text-flex': {
      height: '100%',
    },
    '.simple-hero-banner-text-items': {
      py: ['24px', 'unset'],
      px: ['28px', 'unset'],
      width: '100%',
    },
    '.simple-hero-banner-text-items h1, p': {
      color: 'base.5',
    },
    '.simple-hero-banner-text-items-buttons': {
      flexDirection: ['column', 'row'],
      width: ['100%', 'auto'],
    },
    '.simple-hero-banner-text-items-buttons button': {
      width: ['100%', 'auto'],
      justifyContent: ['center', 'flex-start'],
    },
  },
}
