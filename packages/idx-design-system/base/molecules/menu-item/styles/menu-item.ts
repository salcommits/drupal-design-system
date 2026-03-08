export const menuItem = {
  'menu-item': {
    alignItems: 'center',
    display: 'inline-flex',
    justifyContent: 'center',
    width: ['100%', 'auto'],
    bg: 'base.5',

    '& a': {
      display: 'inline-flex',
      py: 'small4',
      px: 'small3',
      color: 'base.1',
      fontFamily: 'inherit',
      fontWeight: 'semibold',
      textDecoration: 'none',
      fontSize: '16px',
      minWidth: '248px',
      justifyContent: 'space-between',

      '&.active': {
        borderLeftColor: 'base.1',
        borderLeftWidth: '2px',
        borderLeftStyle: 'solid',
        bg: 'base.4',
      },

      '&.child-item': {
        paddingLeft: 'small1',
        fontSize: '14px',
      },

      '&:hover': {
        bg: 'base.4',
      },

      '&:focus': {
        borderColor: 'base.1',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
  },
}
