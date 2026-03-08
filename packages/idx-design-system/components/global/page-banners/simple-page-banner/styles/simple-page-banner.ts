export const simplePageBannerStyles = {
  'simple-page-banner': {
    background: 'base.1',
    paddingTop: [0, 'large1'],
    paddingBottom: 'large2',
    px: ['28px', '112px', '176px'],
    '.simple-page-banner--flex': {
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'flex-end',
      gap: 'small2',
    },
    '.simple-page-banner--breadcrumb': {
      py: ['small2', 'unset', 'unset'],
      px: 'unset',
      maxWidth: '100%',
      flexDirection: 'row',
    },
    '.simple-page-banner--breadcrumb a': {
      overflow: 'hidden',
    },
    '.simple-page-banner--breadcrumb img': {
      marginRight: '8px',
    },
    '.simple-page-banner--text': {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 'small3',
      p: 0,
      '.simple-page-banner--text--header, .simple-page-banner--text--body': {
        color: 'base.5',
      },
    },
  },
}
