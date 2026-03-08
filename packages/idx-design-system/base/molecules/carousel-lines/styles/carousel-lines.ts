const carouselLinesArrow = {
  'carousel-lines-arrow': {
    backgroundColor: 'transparent',
    cursor: 'pointer',
    '&:hover, &:focus': {
      outline: 'none',
    },
  },
}

const carouselLinesItem = {
  'carousel-lines-item-light': {
    width: '48px',
    px: 0,
    py: 0,
    backgroundColor: 'base.3',
    cursor: 'pointer',
    '&:hover, &:focus, &:focus:not(.active)': {
      backgroundColor: 'base.2',
      outline: 'none',
    },
    '&.active': {
      backgroundColor: 'base.1',
    },
  },
  'carousel-lines-item-dark': {
    width: '48px',
    px: 0,
    py: 0,
    backgroundColor: 'tints.light.25',
    cursor: 'pointer',
    '&:hover, &:focus, &:focus:not(.active)': {
      backgroundColor: 'tints.light.50',
      outline: 'none',
    },
    '&.active': {
      backgroundColor: 'base.5',
    },
  },
}

const carouselLinesItems = {
  'carousel-lines-items': {
    gap: '4px !important',
    alignItems: 'stretch',
  },
}

export const carouselLines = {
  ...carouselLinesArrow,
  ...carouselLinesItem,
  ...carouselLinesItems,
}
