import {
  base,
  primary,
  secondary,
  gradients,
  gradientOverlayLight,
  gradientOverlayDark,
  tints,
  feedback,
} from '@/base/atoms/colour/styles/colour'

describe('Colour styles', () => {
  describe('Colour', () => {
    test('primary variable to be an object', () => {
      expect(typeof primary).toBe('object')
    })
    test('Primary palette should match snapshot', () => {
      expect(primary).toMatchSnapshot()
    })
    test('secondary variable to be an object', () => {
      expect(typeof secondary).toBe('object')
    })
    test('Secondary palette should match snapshot', () => {
      expect(secondary).toMatchSnapshot()
    })
    test('base variable to be an object', () => {
      expect(typeof base).toBe('object')
    })
    test('Base palette should match snapshot', () => {
      expect(base).toMatchSnapshot()
    })
    test('feedback variable to be an object', () => {
      expect(typeof base).toBe('object')
    })
    test('Feedback palette should match snapshot', () => {
      expect(feedback).toMatchSnapshot()
    })
    test('Feedback palette should have success and error colours', () => {
      expect(feedback).toHaveProperty('error')
      expect(feedback).toHaveProperty('success')
    })
  })

  describe('Gradient', () => {
    test('should match snapshot', () => {
      expect(gradients).toMatchSnapshot()
    })
  })

  describe('Gradient Overlay Light', () => {
    test('should match snapshot', () => {
      expect(gradientOverlayLight).toMatchSnapshot()
    })
  })

  describe('Gradient Overlay Dark', () => {
    test('should match snapshot', () => {
      expect(gradientOverlayDark).toMatchSnapshot()
    })
  })

  describe('Tints', () => {
    test('should be an object', () => {
      expect(typeof tints).toBe('object')
    })
    test('have a minimum of two tints', () => {
      expect(Object.keys(tints).length).toBeGreaterThanOrEqual(2)
    })
  })
})
