const breadcrumbCollectionBase = {
  margin: '-2px',
  '.breadcrumb-collection-mobile': {
    position: 'relative',
  },
  '.breadcrumb-collection-mobile:after': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: '-1px',
    height: '100%',
    width: '80px',
    pointerEvents: 'none',
  },
  nav: {
    whiteSpace: ['nowrap', 'normal'],
    overflowX: ['scroll', 'visible'],
    padding: '2px',
    paddingRight: ['40px', '2px'],
    '-ms-overflow-style': 'none',
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  },
  overflowX: 'hidden',
  justifyContent: 'flex-start',
  alignItems: 'flex-start',
  alignSelf: ['stretch', 'inherit'],
}

export const breadcrumbCollection = {
  'breadcrumb-collection-light': {
    ...breadcrumbCollectionBase,
    '& .breadcrumb-collection-mobile:after': {
      background:
        'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)',
    },
  },
  'breadcrumb-collection-dark': {
    ...breadcrumbCollectionBase,
    '& .breadcrumb-collection-mobile:after': {
      background:
        'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)',
    },
  },
}
