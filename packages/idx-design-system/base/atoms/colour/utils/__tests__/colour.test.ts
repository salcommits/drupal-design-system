import { theme } from '@/theme/theme'
import {
  generateColourTints,
  generateGradient,
  tintPropsType,
} from '@/base/atoms/colour/utils/colour'

const tints: tintPropsType[] = [
  { label: 'primary-1', hex: '#000000', mode: 'lighten' },
  { label: 'secondary-1', hex: '#FFFFFF', mode: 'darken' },
  { label: 'base-1', hex: theme!.colors!.base![1], mode: 'lighten' },
]

const colorTints = generateColourTints(tints)

Object.entries(colorTints).forEach((entry) => {
  const [label, tintsObj] = entry
  Object.entries(tintsObj).forEach((entry) => {
    const [percent, hex] = entry
    colorTints[label][percent] = typeof hex == 'function' ? hex(theme) : hex
  })
})

describe('Colour utils', () => {
  describe('Color tints', () => {
    test('generated output to be an object', () => {
      expect(typeof generateColourTints(tints)).toBe('object')
    })

    test('should have 5 variations', () => {
      expect(Object.keys(colorTints['primary-1']).length).toBe(5)
    })

    test('should have 5% tint', () => {
      expect(colorTints['primary-1'].hasOwnProperty('05')).toBe(true)
    })

    test('should have 10% tint', () => {
      expect(colorTints['primary-1'].hasOwnProperty('10')).toBe(true)
    })
    test('should have 25% tint', () => {
      expect(colorTints['primary-1'].hasOwnProperty('25')).toBe(true)
    })
    test('should have 50% tint', () => {
      expect(colorTints['primary-1'].hasOwnProperty('50')).toBe(true)
    })
    test('should have 75% tint', () => {
      expect(colorTints['primary-1'].hasOwnProperty('75')).toBe(true)
    })
    test('should match snapshot', () => {
      expect(colorTints).toMatchSnapshot()
    })

    test('primary-1 should be the same as base-1 as they are both black', () => {
      expect(colorTints['primary-1']).toEqual(colorTints['base-1'])
    })
  })

  describe('Gradients', () => {
    test('to match snapshot', () => {
      expect(
        generateGradient(
          'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)',
        ),
      ).toMatchSnapshot()
    })
    test('should have background-image property', () => {
      expect(
        generateGradient(
          'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)',
        ).hasOwnProperty('backgroundImage'),
      ).toBe(true)
    })
    test('Error nothing is passed through', () => {
      expect(generateGradient).toThrow('This must be a gradient')
    })
    test('Error if not gradient', () => {
      expect(() => {
        generateGradient('not a gradient')
      }).toThrow('This must be a gradient')
    })
  })
})
