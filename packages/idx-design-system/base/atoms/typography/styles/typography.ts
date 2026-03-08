import { ThemeUIStyleObject } from 'theme-ui'

export const typography: Record<string, ThemeUIStyleObject> = {
  display: {
    l: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '36px',
        max: '60px',
      },
      lineHeight: {
        min: '44px',
        max: '80px',
      },
    },
    m: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '28px',
        max: '48px',
      },
      lineHeight: {
        min: '40px',
        max: '64px',
      },
    },
    s: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '24px',
        max: '40px',
      },
      lineHeight: {
        min: '32px',
        max: '52px',
      },
    },
  },
  headline: {
    l: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '20px',
        max: '32px',
      },
      lineHeight: {
        min: '28px',
        max: '44px',
      },
    },
    m: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '18px',
        max: '24px',
      },
      lineHeight: {
        min: '24px',
        max: '32px',
      },
    },
    s: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '14px',
        max: '18px',
      },
      lineHeight: {
        min: '18px',
        max: '24px',
      },
    },
  },
  sectionTitle: {
    default: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '14px',
        max: '20px',
      },
      lineHeight: {
        min: '18px',
        max: '28px',
      },
    },
  },
  quote: {
    l: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'light',
      fontSize: {
        min: '24px',
        max: '48px',
      },
      lineHeight: {
        min: '36px',
        max: '60px',
      },
    },
    m: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'light',
      fontSize: {
        min: '16px',
        max: '24px',
      },
      lineHeight: {
        min: '24px',
        max: '40px',
      },
    },
  },
  body: {
    l: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'medium',
      fontSize: {
        min: '18px',
        max: '24px',
      },
      lineHeight: {
        min: '26px',
        max: '36px',
      },
      boldWeight: 'semibold',
    },
    m: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'regular',
      fontSize: {
        min: '16px',
        max: '18px',
      },
      lineHeight: {
        min: '24px',
        max: '24px',
      },
      boldWeight: 'semibold',
    },
    s: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'regular',
      fontSize: {
        min: '14px',
        max: '16px',
      },
      lineHeight: {
        min: '20px',
        max: '24px',
      },
      boldWeight: 'semibold',
    },
    xs: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'regular',
      fontSize: {
        min: '12px',
        max: '14px',
      },
      lineHeight: {
        min: '20px',
        max: '20px',
      },
      boldWeight: 'semibold',
    },
  },
  label: {
    default: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '12px',
        max: '14px',
      },
      lineHeight: {
        min: '16px',
        max: '16px',
      },
    },
    button: {
      fontFamily: 'inherit',
      color: 'base.1',
      weight: 'semibold',
      fontSize: {
        min: '14px',
        max: '18px',
      },
      lineHeight: {
        min: '20px',
        max: '24px',
      },
      textDecoration: 'none',
    },
  },
  stat: {
    l: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '32px',
        max: '80px',
      },
      lineHeight: {
        min: '40px',
        max: '88px',
      },
    },
    m: {
      fontFamily: 'inherit',
      color: 'base.1',

      weight: 'semibold',
      fontSize: {
        min: '24px',
        max: '46px',
      },
      lineHeight: {
        min: '32px',
        max: '80px',
      },
    },
  },
}

export const fontWeights = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
}
