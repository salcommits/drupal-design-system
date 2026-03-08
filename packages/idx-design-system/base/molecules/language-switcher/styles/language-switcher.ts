import { baseButtonStyles } from '@/base/molecules/buttons/styles/buttons'

const languageSwitcherBase = {
  cursor: 'pointer',
  display: 'inline-flex',
  p: ['xsmall1.0', 'xsmall1.1', 'xsmall1.2'],
  position: 'relative',
}

const languageSwitcherDropDown = {
  flexDirection: 'column',
  alignItems: 'flex-start',
  border: `1px solid`,
  borderRadius: 'xsmall',
  position: 'absolute',
  right: '0',
  gap: '0',
  top: '100%',
  zIndex: 1,
}

const languageSwitcherDropDownItem = {
  justifyContent: 'flex-start',
  alignItems: 'flex-start',
  alignSelf: 'stretch',
  py: ['xsmall2.0', 'xsmall2.1', 'xsmall2.2'],
  px: ['small4.0', 'small4.1', 'small4.2'],
  color: 'inherit',
  textDecoration: 'none',
  fontFamily: 'inherit',
  fontSize: '14px',
  lineHeight: '20px',
  fontWeight: 'semibold',
  textWrap: 'nowrap',
  backgroundColor: 'transparent',
  borderRadius: 0,
}

export const languageSwitcher = {
  'language-switcher-light': {
    ...languageSwitcherBase,
    color: 'base.1',
    '.dropdown-list': {
      ...languageSwitcherDropDown,
      bg: 'base.5',
      borderColor: 'base.1',
    },
  },
  'language-switcher-dark': {
    ...languageSwitcherBase,
    color: 'base.5',
    '.dropdown-list': {
      ...languageSwitcherDropDown,
      color: 'base.5',
      bg: 'base.1',
      borderColor: 'base.2',
    },
  },
}

export const languageSwitcherLink = {
  'language-switcher-link-light': {
    ...languageSwitcherDropDownItem,
    color: 'base.1',
    '&.active': {
      backgroundColor: 'base.3',
    },
    '&:hover, &:focus': {
      outline: 'none',
      color: 'base.5',
      backgroundColor: 'base.1',
    },
  },
  'language-switcher-link-dark': {
    ...languageSwitcherDropDownItem,
    color: 'base.5',
    '&.active': {
      backgroundColor: 'base.2',
    },
    '&:hover, &:focus': {
      outline: 'none',
      color: 'base.1',
      backgroundColor: 'base.5',
    },
  },
}

export const languageSwitcherButton = {
  'language-switcher-button-light': {
    ...baseButtonStyles,
    alignItems: 'flex-start',
    div: {
      paddingLeft: 'xsmall1.2',
    },
    span: {
      color: 'base.1',
      fontSize: '16px',
    },
    color: 'base.1',
    bg: 'transparent',
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.1',
    },
    '& > div > img': {
      width: '24px',
      height: '24px',
    },
  },
  'language-switcher-button-dark': {
    ...baseButtonStyles,
    alignItems: 'flex-start',
    div: {
      paddingLeft: 'xsmall1.2',
    },
    span: {
      color: 'base.5',
      fontSize: '16px',
    },
    color: 'base.5',
    bg: 'transparent',
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.5',
    },
    '& > div > img': {
      width: '24px',
      height: '24px',
    },
  },
}
