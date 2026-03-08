import {
  createTextStyleVariants,
  generateTextGradient,
} from '@/base/atoms/typography/utils/typography'
import { ThemeUIStyleObject } from 'theme-ui'

const testTypography: Record<string, ThemeUIStyleObject> = {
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
      letterSpacing: {
        min: '44px',
        max: '80px',
      },
      gradient: 'linear-gradient( blah blah blag)',
      textTransform: 'uppercase',
      textDecoration: 'underline',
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
        min: '24px',
        max: '40px',
      },
      boldWeight: 'semibold',
    },
  },
  label: {
    button: {
      fontFamily: 'inherit',
      color: 'base.1',
      weight: 'medium',
      fontSize: {
        min: '18px',
        max: '24px',
      },
      lineHeight: {
        min: '24px',
        max: '40px',
      },
      boldWeight: 'semibold',
    },
  },
}

describe('Typography Utils', () => {
  describe('Create text style variant', () => {
    test('matches snapshot', () => {
      const json = createTextStyleVariants(testTypography)
      expect(json).toMatchSnapshot()
    })
    test('h1 contains optional properties', () => {
      const json = createTextStyleVariants(testTypography)
      expect(json).toMatchSnapshot()
    })
  })
  describe('Text gradient', () => {
    test('matches snapshot', () => {
      const json = generateTextGradient('linear-gradient blah blah blag')
      expect(json).toMatchSnapshot()
    })
    test('has background image', () => {
      const json = generateTextGradient('linear-gradient blah blah blag')
      expect(json.backgroundImage).toBe('linear-gradient blah blah blag')
    })
  })
})
