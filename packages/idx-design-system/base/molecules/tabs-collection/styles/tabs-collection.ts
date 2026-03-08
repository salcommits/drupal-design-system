const tabsCollectionBase = {
  flexDirection: 'row',
  '.tabs-collection-items': {
    flexDirection: 'row',
    flexGrow: 1,
    gap: 0,
    alignItems: 'stretch',
    flex: '1 0',
  },
  '.tabs-item:not(.active)': {
    borderBottom: '2px solid',
    pb: 'small3',
  },
  button: {
    flex: 'inherit',
    textAlign: 'center',
    justifyContent: 'center',
  },
}

export const tabsCollection = {
  'tabs-collection-light': {
    ...tabsCollectionBase,
    '.tabs-collection-items > .tabs-item:not(.active)': {
      borderColor: 'base.3',
    },
  },
  'tabs-collection-dark': {
    ...tabsCollectionBase,
    '.tabs-collection-items > .tabs-item:not(.active)': {
      borderColor: 'base.2',
    },
  },
}
