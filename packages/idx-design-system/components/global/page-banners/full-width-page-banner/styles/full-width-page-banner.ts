export const fullWidthPageBannerStyles = {
  'full-width-page-banner': {
    position: ['unset', 'relative'],
    '.full-width-banner-image': {
      maxHeight: ['160px', '324px', '480px'],
      position: ['null', 'relative'],
      zIndex: 1,
    },
    '.full-width-banner-image img': {
      width: ['100%'],
      maxHeight: ['160px', '324px', '480px'],
      objectFit: 'cover',
      objectPosition: 'center',
    },
    '.full-width-banner-text-flex': {
      gap: ['0', 'small2'],
    },
    '.full-width-banner-text-breadcrumb': {
      py: ['24px', 'unset'],
      px: ['28px', 'unset'],
      maxWidth: '100%',
    },
    '.full-width-banner-text-breadcrumb a': {
      color: ['unset', 'base.5'],
      overflow: 'hidden',
    },
    '.full-width-banner-text-breadcrumb img': {
      marginRight: '8px',
    },
    '.offset': {
      gridColumn: ['none', 'span 0', 'span 1'],
    },
    '.full-width-banner-text': {
      pt: ['unset'],
      pb: ['unset', 'medium4', 'medium1'],
      pl: ['unset', 'medium2', 'unset'],
      pr: ['unset', 'medium2', 'unset'],
      position: ['null', 'absolute'],
      top: ['unset', 0],
      left: ['unset', 0],
      right: ['unset', 0],
      bottom: ['unset', 0],
      zIndex: 1,
      background: [
        'unset',
        'linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.50) 100%)',
      ],
    },
    '.full-width-banner-text-grid': {
      padding: ['0 !important'],
    },
    '.full-width-banner-text h1, h2, h3, h4, h5, p': {
      color: ['base.1', 'base.5'],
    },
    '.full-width-banner-text-items': {
      py: ['24px', 'unset'],
      px: ['28px', 'unset'],
    },
  },
}
