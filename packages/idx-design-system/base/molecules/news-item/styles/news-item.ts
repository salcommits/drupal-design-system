export const newsItem = {
  'news-item': {
    maxWidth: ['394px', '394px', '608px'],
    display: 'inline-flex',
    flexDirection: 'column',
    flexShrink: '0',
    gap: '0',
    '.image-wrap': {
      flexShrink: '0',
      alignSelf: 'stretch',
    },
    '.image-wrap.hovered img': {
      transition: '0.3s all ease-in-out',
      transform: 'scale(1.2)',
    },
    '.image-wrap > div': {
      width: ['394px', '394px', '608px'],
    },
    '.text-wrap': {
      flexDirection: 'column',
      gap: 'small2',
      p: ['small2', 'small2', 'small1'],
      '.text': {
        flexDirection: 'column',
        gap: 'small3',
      },
      '.tag-date': {
        flexDirection: ['inherit', 'row'],
        alignItems: ['flex-start', 'center'],
        textAlign: ['left', 'center'],
      },
    },
    'a > div': {
      pl: '0px',
    },
    '&:hover': {
      cursor: 'pointer',
    },
    '&:hover .text-wrap, &:hover .text-wrap *': {
      backgroundColor: 'base.1',
      color: 'base.5',
    },
  },
}
