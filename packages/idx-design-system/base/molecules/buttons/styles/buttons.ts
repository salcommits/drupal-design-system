export const baseButtonStyles = {
  py: 'small4',
  px: 'small3',
  borderRadius: 'none',
  alignItems: 'center',
  display: 'inline-flex',
  fontFamily: 'inherit',
  fontWeight: 'semibold',
  justifyContent: 'center',
  width: ['100%', 'auto'],
}

export const buttons = {
  action: {
    p: 0,
    bg: 'transparent',
  },
  primary: {
    ...baseButtonStyles,
    bg: 'base.1',
    '.label-button': {
      color: 'base.5',
    },
    '&:hover': {
      bg: 'base.2',
    },
    '&:focus': {
      bg: 'base.1',
      outline: '2px solid',
      outlineColor: 'base.3',
    },
  },
  secondary: {
    ...baseButtonStyles,
    '.label-button': {
      color: 'base.1',
    },
    bg: 'tints.dark.05',
    '&:hover': {
      bg: 'tints.dark.10',
    },
    '&:focus': {
      bg: 'tints.dark.05',
      outline: '2px solid',
      outlineColor: 'base.3',
    },
  },
  tertiary: {
    ...baseButtonStyles,
    '.label-button': {
      color: 'base.1',
    },
    bg: 'transparent',
    outline: '1px solid',
    outlineColor: 'base.3',
    '&:hover': {
      outlineColor: 'base.1',
    },
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.3',
    },
  },
  'text-link': {
    ...baseButtonStyles,
    bg: 'transparent',
    '.label-button': {
      color: 'base.1',
    },
    '&:hover': {
      textDecoration: 'underline',
      textUnderlineOffset: '4px',
      color: 'base.2',
      fontWeight: 'semibold',
    },
    '&:focus': {
      textDecoration: 'underline',
      textUnderlineOffset: '4px',
      outline: '2px solid',
      outlineColor: 'base.1',
    },
  },
  'primary-dark': {
    ...baseButtonStyles,

    bg: 'base.5',
    '.label-button': {
      color: 'base.1',
    },
    '&:hover': {
      bg: 'base.4',
    },
    '&:focus': {
      bg: 'base.5',
      outline: '2px solid',
      outlineColor: 'base.2',
    },
  },
  'secondary-dark': {
    ...baseButtonStyles,
    bg: 'tints.light.10',
    '.label-button': {
      color: 'base.5',
    },
    '&:hover': {
      bg: 'tints.light.25',
    },
    '&:focus': {
      bg: 'tints.light.10',
      outline: '2px solid',
      outlineColor: 'base.5',
    },
  },
  'tertiary-dark': {
    ...baseButtonStyles,
    bg: 'transparent',
    outline: '1px solid',
    outlineColor: 'tints.light.50',
    '.label-button': {
      color: 'base.5',
    },
    '&:hover': {
      outlineColor: 'base.5',
    },
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.5',
    },
  },
  'text-link-dark': {
    ...baseButtonStyles,
    bg: 'transparent',
    '.label-button': {
      color: 'base.5',
    },
    '&:hover': {
      textDecoration: 'underline',
      textUnderlineOffset: '4px',
      color: 'base.3',
    },
    '&:focus': {
      textDecoration: 'underline',
      textUnderlineOffset: '4px',
      outline: '2px solid',
      outlineColor: 'base.5',
    },
  },
}
