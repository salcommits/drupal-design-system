const categoryTagsBase = {
  display: 'inline-flex',
  p: 'xsmall1',
  outline: '1px solid',
  textDecoration: 'none',
}

export const categoryTags = {
  'category-tags-light': {
    ...categoryTagsBase,
    outlineColor: 'base.1',
    color: 'base.1',
    '&:hover': {
      outlineColor: 'tints.dark.50',
    },
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.1',
    },
  },
  'category-tags-dark': {
    ...categoryTagsBase,
    outlineColor: 'base.5',
    color: 'base.5',
    '&:hover': {
      outlineColor: 'tints.light.50',
    },
    '&:focus': {
      outline: '2px solid',
      outlineColor: 'base.5',
    },
  },
}
