import { ExactTheme as Theme } from '@/theme/theme'
import { ThemeUICSSObject } from 'theme-ui'

const tabsItemBase = {
  display: 'inline-flex',
  borderRadius: 'none',
  alignItems: 'center',
  fontFamily: 'inherit',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  px: 'small2',
  py: 'small3',
  pb: (t: Theme) => `calc(${t.space.small3} - 2px)`,
}

export const tabsItem: ThemeUICSSObject = {
  'tabs-item-light': {
    ...tabsItemBase,
    '& h5, & h6': {
      color: 'base.1',
    },
    '&:hover, &:focus, &.active': {
      outline: 'none',
    },
    '&:not(.active):hover h5, &:not(.active):hover h6': {
      color: 'base.2',
    },
    '&:focus, &:focus:not(.active)': {
      border: '2px solid',
      borderColor: 'base.1',
      px: (t: Theme) => `calc(${t.space.small2} - 2px)`,
      py: (t: Theme) => `calc(${t.space.small3} - 2px)`,
    },
    '&.active': {
      borderBottom: '2px solid',
      borderColor: 'base.1',
    },
  },
  'tabs-item-dark': {
    ...tabsItemBase,
    '& h5, & h6': {
      color: 'base.5',
    },
    '&:hover, &:focus, &.active': {
      outline: 'none',
    },
    '&:hover:not(.active) h5, &:hover:not(.active) h6': {
      color: 'tints.light.50',
    },
    '&:focus, &:focus:not(.active)': {
      border: '2px solid',
      borderColor: 'base.5',
    },
    '&.active': {
      borderBottom: '2px solid',
      borderColor: 'base.5',
    },
  },
}
