export const profileCardStyles = {
  'profile-card': {
    width: ['240px', '320px', '396px'],
    height: ['340px', '364px', '448px'],
    flexDirection: 'column',
    gap: 0,
    flexShrink: 0,
    alignItems: 'flex-start',
    overflow: 'hidden',

    '.profile-card--image': {
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    },

    '.profile-card--content': {
      p: 'small2',
      zIndex: 1,
      width: '100%',
      // height: '56px',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      alignItems: 'flex-start',
      gap: 'small3',
      bg: 'base.4',

      '.profile-card--button': {
        display: 'none',
        button: {
          paddingLeft: 0,
        },

        '> button': {
          p: 0,
        },
      },

      '.profile-card--text': {
        display: 'flex',
        flexDirection: 'column',
        gap: 'xsmall1',
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        alignSelf: 'stretch',
      },

      // Hover state
      '&.hovered': {
        bg: 'base.2',

        '.profile-card--button': {
          display: 'flex',
        },
      },
      '&.active': {
        bg: 'base.1',
        '.profile-card--button': {
          display: 'flex',
        },
      },
    },

    // Active state
    '.profile-card--spacer': {
      visibility: 'hidden',
      display: 'flex',

      '&.active': {
        visibility: ['hidden', 'visible'],
        width: '100%',
        justifyContent: 'center',
      },
    },
  },
}
