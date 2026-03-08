const statsRowBase = {
  padding: ['0', 'large1'],
  px: [0, 'large1'],
  flexDirection: 'column',
  '.intro': {
    flexDirection: 'column',
  },
  '.stats-row-list': {
    px: 0,
    pl: 0,
    pr: 0,
    alignItems: 'normal',
  },
}

export const statsRow = {
  'stats-row': {
    ...statsRowBase,
    color: 'base.2',
  },
}
