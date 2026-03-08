const bodyLinkBase = {
  fontWeight: 'regular',
  fontSize: '18px',
  lineHeight: '28px',
  fontFamily: 'inherit',
}

export const bodyLink = {
  'body-link-light': {
    ...bodyLinkBase,
    a: {
      color: 'base.1',
      fontWeight: 'regular',
      textDecoration: 'underline',
      '&:hover': {
        color: 'base.2',
      },
      '&:focus': {
        color: 'base.1',
        outline: '1px solid',
      },
      '&.active': {
        color: 'base.1',
        outline: '1px solid',
      },
    },
  },
  'body-link-dark': {
    ...bodyLinkBase,
    a: {
      color: 'base.5',
      fontWeight: 'regular',
      textDecoration: 'underline',
      '&:hover': {
        color: 'base.3',
      },
      '&:focus': {
        color: 'base.5',
        outline: '1px solid',
      },
      '&.active': {
        color: 'base.5',
        outline: '1px solid',
      },
    },
  },
}
