const arrowsButtonsBase = {
  display: 'inline-flex',
  p: 'xsmall1',
  textUnderlineOffset: '2px',
  bg: 'transparent',
  borderRadius: 0,
}

export const arrowsButtons = {
  'arrows-buttons-light': {
    ...arrowsButtonsBase,
    bg: 'base.1',
    '&:hover': {
      bg: 'base.2',
    },
    '&:focus': {
      bg: 'base.1',
      outline: '2px solid',
      outlineColor: 'base.3',
    },
  },
  'arrows-buttons-dark': {
    ...arrowsButtonsBase,
    bg: 'base.5',
    '&:hover': {
      bg: 'base.3',
    },
    '&:focus': {
      bg: 'base.5',
      outline: '2px solid',
      outlineColor: 'base.2',
    },
  },
  'arrows-buttons-transparent-light': {
    ...arrowsButtonsBase,
    '&:hover': {
      outline: '1px solid',
      outlineColor: 'base.1',
    },
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.2',
    },
  },
  'arrows-buttons-transparent-dark': {
    ...arrowsButtonsBase,
    '&:hover': {
      outline: '1px solid',
      outlineColor: 'base.5',
    },
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.3',
    },
  },
}
