import { gradientOverlayDark } from '@/base/atoms/colour/styles/colour'

const baseNavigationStyles = {
  background: 'base.5',
  width: '100%',
  scrollBackground: 'base.5',
  py: 'small2',
  px: 'medium4',
  position: 'fixed',
  transition: 'top 0.4s ease-out',
  zIndex: 5,
  maxHeight: ['64px', '78px', '128px'],
  '.level-2, .level-3': {
    display: 'none',
    position: 'absolute',
  },
  div: {
    position: 'relative',
  },
  'div:hover > .level-2': {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    bg: 'base.1',
    minWidth: '236px',
    '& a': {
      color: 'base.5',
      '&.active': {
        borderLeftColor: 'base.5',
        borderLeftWidth: '2px',
        borderLeftStyle: 'solid',
        borderRight: 0,
        borderTop: 0,
        borderBottom: 0,
      },
      '&:hover': {
        background: 'tints.light.10',
      },
      '&:focus': {
        borderColor: 'base.5',
        borderWidth: '2px',
      },
    },
  },
  '.header-navigation-position-right .navigation-item:last-child:hover .level-2':
    {
      right: 0,
    },
  'div:hover > .level-2 div': {
    justifyContent: 'flex-start',
  },
  'div:hover > .level-2 div a': {
    px: 'small3',
    py: 'xsmall1',
    minHeight: 'small2',
    width: '100%',
  },
  '.level-2 div:hover  > .level-3': {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    bg: 'base.3',
    minWidth: '236px',
  },
  searchStyles: {
    width: 'auto',
    py: [null, null, 'small2'],
    px: [null, null, 'small3'],
  },
  '.header-wrapper-flex': {
    justifyContent: 'space-between',
  },
  '.header-navigation, .header-navigation-position': {
    width: '100%',
  },
  '.header-navigation-flex': {
    justifyContent: 'flex-end',
  },
}

const baseNavigationPosition = {
  '.header-navigation-position-left': {
    justifyContent: 'flex-start',
  },
  '.header-navigation-position-center': {
    justifyContent: 'center',
  },
  '.header-navigation-position-right': {
    justifyContent: 'flex-end',
  },
}

export const navigationStyles = {
  ...baseNavigationStyles,
  ...baseNavigationPosition,
  overlay: {
    ...baseNavigationStyles,
    ...baseNavigationPosition,
    scrollBackground: 'base.1',
    background: gradientOverlayDark.top,
    searchStyles: {
      ...baseNavigationStyles.searchStyles,
    },
  },
}
