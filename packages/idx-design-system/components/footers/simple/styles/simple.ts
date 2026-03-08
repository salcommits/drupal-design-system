export const baseFooterStyles = {
  background: 'base.5',
  py: 'small2',
  px: 'medium4',
  position: 'relative',
  zIndex: 5,
  '> div': {
    flexDirection: ['column', 'column', 'initial'],
    justifyContent: 'space-between',
    alignItems: 'start',
    flexWrap: ['wrap', 'wrap', null],
  },
  '.social-links': {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 'small3',
  },
}
