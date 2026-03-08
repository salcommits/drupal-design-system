export const tallFullWidthBannerStyles = {
  'tall-full-width-banner': {
    position: 'relative',
    header: {
      position: 'absolute',
      zIndex: 5,
      width: '100%',
    },
    '.tall-full-width-banner': {
      position: 'relative',
      width: '100%',
      display: ['flex', null],
      flexDirection: ['column', null],
    },
    '.tall-full-width-banner-background': {
      background: ['base.1', 'tints.dark.50'],
      position: 'relative',
      height: [null, '100%'],
      width: [null, '100%'],
      display: 'inline-flex',
    },
    '.tall-full-width-banner-image': {
      position: ['relative', 'absolute'],
      height: ['200px', '100%'],
      flexGrow: [1, null],
      width: ['100%'],
    },
    '.tall-full-width-banner-image img': {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center',
    },
    '.tall-full-width-banner-grid': {
      height: '100%',
      py: ['small2', 'large1'],
      px: [null, 'large1', null],
    },
    '.tall-full-width-banner-text': {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 'small3',
    },
    '.tall-full-width-banner-text nav': {
      textAlign: 'center',
    },

    '.alignment-left .tall-full-width-banner-text': {
      alignItems: ['center', 'baseline'],
    },
    '.alignment-left .tall-full-width-banner-text nav': {
      textAlign: ['center', 'left'],
    },
    '.alignment-left .tall-full-width-banner-text nav a:first-of-type': {
      paddingLeft: [null, '0'],
    },
  },
}
