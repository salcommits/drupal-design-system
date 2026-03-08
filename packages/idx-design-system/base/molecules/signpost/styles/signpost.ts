const signpostBase = {
  width: '100%',
  backgroundColor: 'base.1',
  '> div.section-wrap.hovered': {
    backgroundColor: 'tints.light.25',
  },
  '.image-wrap.hovered img': {
    transition: '0.3s all ease-in-out',
    transform: 'scale(1.2)',
  },
  '.image-wrap': {
    alignSelf: 'stretch',
  },
  'a > div': {
    pl: '0px',
  },
  '&:hover': {
    cursor: 'pointer',
  },
}

export const signpostItem = {
  'signpost-large': {
    ...signpostBase,
    minWidth: ['240px', 'unset'],
    flexDirection: ['column', 'row', 'column'],
    '.image-wrap': {
      width: '100%',
    },
    '.image-wrap > div': {
      minWidth: '100%',
    },
    '.section-wrap': {
      display: 'flex',
      width: ['auto', '100%', 'auto'],
      padding: 'small1',
      flexDirection: 'column',
    },
    '.section': {
      flexDirection: 'column',
    },
    '.section-content': {
      flexDirection: 'column',
    },
  },
  'signpost-medium': {
    ...signpostBase,
    '.image-wrap': {
      flexShrink: '0',
      alignSelf: 'stretch',
    },
    '.image-wrap > div': {
      width: '224px',
    },
    '.section-wrap': {
      padding: 'small2',
      flexDirection: 'column',
      alignSelf: 'stretch',
    },
    '.section': {
      flexDirection: 'column',
      flex: '1 0 0',
    },
    '.section-content': {
      flexDirection: 'column',
    },
  },
  'signpost-small': {
    ...signpostBase,
    '.image-wrap > div': {
      width: '200px',
    },
    '.section-wrap': {
      padding: 'small2',
      flexDirection: 'column',
      flex: '1 0 0',
      alignSelf: 'stretch',
    },
    '.section': {
      flexDirection: 'column',
      alignSelf: 'stretch',
      flex: '1 0 0',
    },
    '.section-content': {
      flexDirection: 'column',
      alignSelf: 'stretch',
    },
  },
}
