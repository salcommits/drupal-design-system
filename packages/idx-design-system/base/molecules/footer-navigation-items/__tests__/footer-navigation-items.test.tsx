import { renderJSON } from 'test-utils'
import { FooterNavigationItem } from '@/base/molecules/footer-navigation-items/footer-navigation-items'

describe('Footer nav item', () => {
  test('renders', () => {
    const json = renderJSON(
      <FooterNavigationItem>Link text</FooterNavigationItem>,
    )
    expect(json).toMatchSnapshot()
  })
  test('has correct css', () => {
    const json = renderJSON(
      <FooterNavigationItem>Link text</FooterNavigationItem>,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-2)')
  })
  test('has correct css hover state', () => {
    const json = renderJSON(
      <FooterNavigationItem>Link text</FooterNavigationItem>,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-3)', {
      target: ':hover',
    })
  })
  test('has correct css on active state', () => {
    const json = renderJSON(
      <FooterNavigationItem href={'/foo-bar'}>Link text</FooterNavigationItem>,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-3)', {
      target: '.active',
    })
  })
})
