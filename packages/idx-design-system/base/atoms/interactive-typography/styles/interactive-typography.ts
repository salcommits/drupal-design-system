import { ThemeUIStyleObject } from 'theme-ui'

export const linkStyles: Record<string, ThemeUIStyleObject> = {
  body: {
    l: {
      color: 'base.1',
      fontFamily: 'inherit',
      fontWeight: 'medium',
      fontSize: {
        min: '18px',
        max: '24px',
      },
      lineHeight: {
        min: '24px',
        max: '40px',
      },
      textDecoration: 'underline',
      py: 0,
      px: 0,
      '&:hover': {
        color: 'base.3',
      },
      '&:focus': {
        color: 'base.3',
        outline: '1px solid',
        outlineColor: 'base.3',
      },
      '&.active': {
        color: 'base.3',
      },
    },
    m: {
      color: 'base.1',

      fontFamily: 'inherit',
      fontWeight: 'medium',
      fontSize: {
        min: '16px',
        max: '18px',
      },
      lineHeight: {
        min: '24px',
        max: '24px',
      },
      textDecoration: 'underline',
      py: 0,
      px: 0,
      '&:hover': {
        color: 'base.3',
      },
      '&:focus': {
        color: 'base.3',
        outline: '1px solid',
        outlineColor: 'base.3',
      },
      '&.active': {
        color: 'base.3',
      },
    },
    s: {
      color: 'base.1',

      fontFamily: 'inherit',
      fontWeight: 'medium',
      fontSize: {
        min: '14px',
        max: '16px',
      },
      lineHeight: {
        min: '20px',
        max: '24px',
      },
      textDecoration: 'underline',
      py: 0,
      px: 0,
      '&:hover': {
        color: 'base.3',
      },
      '&:focus': {
        color: 'base.3',
        outline: '1px solid',
        outlineColor: 'base.3',
      },
      '&.active': {
        color: 'base.3',
      },
    },
    xs: {
      color: 'base.1',

      fontFamily: 'inherit',
      fontWeight: 'medium',
      fontSize: {
        min: '12px',
        max: '14px',
      },
      lineHeight: {
        min: '20px',
        max: '20px',
      },
      textDecoration: 'underline',
      py: 0,
      px: 0,
      '&:hover': {
        color: 'base.3',
      },
      '&:focus': {
        color: 'base.3',
        outline: '1px solid',
        outlineColor: 'base.3',
      },
      '&.active': {
        color: 'base.3',
      },
    },
  },
  tag: {
    default: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '12px',
        max: '14px',
      },
      lineHeight: {
        min: '14px',
        max: '16px',
      },
      letterSpacing: {
        min: '0.8px',
        max: '0.8px',
      },
      textTransform: 'uppercase',
      textDecoration: 'none',
    },
  },
  navigation: {
    l: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'medium',
      fontSize: {
        min: '16px',
        max: '18px',
      },
      lineHeight: {
        min: '20px',
        max: '24px',
      },
      textDecoration: 'none',
    },
    m: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'medium',
      fontSize: {
        min: '14px',
        max: '16px',
      },
      lineHeight: {
        min: '16px',
        max: '24px',
      },
      textDecoration: 'none',
    },
    s: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'medium',
      fontSize: {
        min: '12px',
        max: '14px',
      },
      lineHeight: {
        min: '16px',
        max: '20px',
      },
      textDecoration: 'none',
    },
  },
  breadcrumb: {
    default: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'regular',
      fontSize: {
        min: '12px',
        max: '14px',
      },
      lineHeight: {
        min: '16px',
        max: '20px',
      },
      textDecoration: 'none',
    },
    active: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '12px',
        max: '14px',
      },
      lineHeight: {
        min: '16px',
        max: '20px',
      },
      textDecoration: 'none',
    },
  },
}
