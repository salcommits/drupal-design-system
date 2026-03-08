const paginationNumbersBase = {
  display: 'inline-flex',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  bg: 'transparent',
}

export const paginationNumbers = {
  'pagination-numbers-light': {
    ...paginationNumbersBase,
    color: 'base.2',
    '&:hover': {
      color: 'base.1',
    },
    '&.active': {
      color: 'base.1',
      fontWeight: 'bold',
    },
    '& span': {
      color: 'base.2',
    },
  },
  'pagination-numbers-dark': {
    ...paginationNumbersBase,
    color: 'tints.light.50',
    '&:hover': {
      color: 'base.5',
    },
    '&.active': {
      color: 'base.5',
      fontWeight: 'bold',
    },
    '& span': {
      color: 'tints.light.50',
    },
  },
}

export const paginationEllipsis = {
  'pagination-ellipsis-light': {
    ...paginationNumbers['pagination-numbers-light'],
    textDecoration: 'none',
  },
  'pagination-ellipsis-dark': {
    ...paginationNumbers['pagination-numbers-dark'],
    textDecoration: 'none',
  },
}
