const statItemBase = {
  flexDirection: 'column',
  '.align-left': {
    marginTop: 'auto',
    'a > div': {
      pl: '0px',
    },
  },
  '.wrapper': {
    alignSelf: 'stretch',
    flexDirection: 'column',
  },
  '.icon-wrapper': {
    flexDirection: 'column',
    pr: '0px',
  },
}

export const statFullItem = {
  'stat-full': {
    ...statItemBase,
    color: 'base.2',
  },
}
