export const searchStyles = {
  bg: 'base.1',
  '.search-wrapper-tint': {
    bg: 'tints.light.10',
    display: 'flex',
    flexDirection: 'column',
    gap: 'small1',
    px: 'small1',
    py: 'medium3',
  },
  '.search-input-wrapper': {
    borderRadius: 0,
    border: 'none',
    borderBottom: '1px solid',
    borderColor: 'base.5',
    display: 'flex',
    alignItems: 'center',
  },
  '.search-input': {
    background: 'transparent',
    border: 0,
    width: '100%',
    color: 'base.5',
    p: 0,
    height: '68px',
    lineHeight: '32px',
    fontSize: '24px',
    fontWeight: 'semibold',
    '&::placeholder': {
      color: 'base.2',
    },
    '&:focus': {
      outline: 'none',
    },
  },
  '.search-close': {
    '&:focus': {
      borderRadius: 0,
      outline: '1px solid',
      outlineColor: 'base.5',
    },
  },
  '.search-results-list-wrapper': {
    display: 'flex',
    flexDirection: 'column',
    gap: 'small3',
    p: {
      color: 'base.5',
    },
  },
  '.search-results-list': {
    display: 'flex',
    flexDirection: 'column',
    gap: 'xsmall1',
  },
  '.search-result': {
    display: 'flex',
    gap: 'xsmall1',
    p: 'xsmall2',
    a: {
      p: 'xsmall2',
      color: 'base.2',
      textDecoration: 'none',
      '&:hover': {
        bg: 'tints.light.10',
      },
      '&:focus': {
        border: 0,
        outline: '1px solid',
        outlineColor: 'base.5',
      },
      b: {
        color: 'base.5',
      },
    },
  },
}
