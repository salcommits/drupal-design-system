const breadcrumbItemBase = {
  display: 'inline-flex',
  alignItems: 'flex-end',
  fontSize: '16px',
  lineHeight: '20px',
  padding: 'xsmall1',
  outlineOffset: 0,
}

const breadcrumbItemLink = {
  ...breadcrumbItemBase,
  fontWeight: 'regular',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
  paddingRight: 0,
}

const breadcrumbItemActive = {
  ...breadcrumbItemBase,
  fontWeight: 'semibold',
}

export const breadcrumbItem = {
  'breadcrumb-item-light': {
    ...breadcrumbItemLink,
    color: 'base.2',
    '&:hover': {
      color: 'base.1',
    },
    '&:focus': {
      color: 'base.2',
      outline: '2px solid',
      outlineColor: 'base.1',
    },
  },
  'breadcrumb-item-dark': {
    ...breadcrumbItemLink,
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
    color: 'base.3',
    '&:hover': {
      color: 'base.5',
    },
    '&:focus': {
      color: 'base.3',
      outline: '2px solid',
      outlineColor: 'base.5',
    },
  },
  'breadcrumb-item-active-light': {
    ...breadcrumbItemActive,
    color: 'base.1',
  },
  'breadcrumb-item-active-dark': {
    ...breadcrumbItemActive,
    color: 'base.5',
  },
}
