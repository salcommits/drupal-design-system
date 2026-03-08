import {
  isRelative,
  isActiveLinkClass,
  extractNumbersArrayFromFluidStyles,
} from '@/utils/utils'

jest.mock('next/navigation', () => ({
  usePathname: () => '/test-link',
}))

describe('Utilities', () => {
  test('is relative to check correctly', () => {
    expect(isRelative('/test')).toBeTruthy()
    expect(isRelative('https://www.example.com/test')).toBeFalsy()
  })
  test('is active to check if current link is active', () => {
    expect(isActiveLinkClass('/test-link')).toBe('active')
    expect(isActiveLinkClass('/test-link-2')).toBeFalsy
  })
  test("extract doesn't return if not correctly formatted clamp", () => {
    const values = extractNumbersArrayFromFluidStyles('asdfasdfasdfasdf')
    expect(values).toMatchSnapshot()
  })
  test('extract returns array if not correctly formatted clamp', () => {
    const values = extractNumbersArrayFromFluidStyles(
      'clamp(48px, calc(48px + calc(0.07692307692307693 * (100vw - 768px))), 112px)',
    )
    expect(values).toMatchSnapshot()
  })
})
