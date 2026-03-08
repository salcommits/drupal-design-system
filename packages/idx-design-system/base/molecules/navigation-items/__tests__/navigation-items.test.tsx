import { NavigationItem } from '@/base/molecules/navigation-items/navigation-items'
import { renderJSON } from 'test-utils'

describe('Text links (light)', () => {
  test('renders', () => {
    const json = renderJSON(<NavigationItem>Link text</NavigationItem>)
    expect(json).toMatchSnapshot()
  })
  test('has correct css for light mode', () => {
    const json = renderJSON(<NavigationItem>Link text</NavigationItem>)
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-1)')
    expect(json).not.toHaveStyleRule('outline', '2px solid')
  })
  test('has correct css for light mode hover state', () => {
    const json = renderJSON(<NavigationItem>Link text</NavigationItem>)
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-2)', {
      target: ':hover',
    })
  })
  test('has correct css for light mode hover state', () => {
    const json = renderJSON(<NavigationItem>Link text</NavigationItem>)
    expect(json).toHaveStyleRule('border', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'border-color',
      'var(--theme-ui-colors-base-1)',
      {
        target: ':focus',
      },
    )
  })
  test('has correct css for light mode active state', () => {
    const json = renderJSON(<NavigationItem>Link text</NavigationItem>)
    expect(json).toHaveStyleRule('border-bottom', '2px solid', {
      target: '.active',
    })
  })
  test('Match snapshot for light mode with S size of text', () => {
    const json = renderJSON(
      <NavigationItem size="s" mode="light">
        Link text
      </NavigationItem>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Match snapshot for light mode with M size of text', () => {
    const json = renderJSON(
      <NavigationItem size="m" mode="light">
        Link text
      </NavigationItem>,
    )
    expect(json).toMatchSnapshot()
  })
})
describe('Text links (dark)', () => {
  test('renders', () => {
    const json = renderJSON(
      <NavigationItem mode="dark">Link text</NavigationItem>,
    )
    expect(json).toMatchSnapshot()
  })
  test('has correct css for dark mode', () => {
    const json = renderJSON(
      <NavigationItem mode="dark">Link text</NavigationItem>,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)')
    expect(json).not.toHaveStyleRule('outline', '2px solid')
  })
  test('has correct css for dark mode hover state', () => {
    const json = renderJSON(
      <NavigationItem mode="dark">Link text</NavigationItem>,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-3)', {
      target: ':hover',
    })
  })
  test('has correct css for dark mode hover state', () => {
    const json = renderJSON(
      <NavigationItem mode="dark">Link text</NavigationItem>,
    )
    expect(json).toHaveStyleRule('border', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'border-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: ':focus',
      },
    )
  })
  test('has correct css for dark mode active state', () => {
    const json = renderJSON(
      <NavigationItem mode="dark">Link text</NavigationItem>,
    )
    expect(json).toHaveStyleRule('border-bottom', '2px solid', {
      target: '.active',
    })
  })
  test('Match snapshot for dark mode with S size of text', () => {
    const json = renderJSON(
      <NavigationItem size="s" mode="dark">
        Link text
      </NavigationItem>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Match snapshot for dark mode with M size of text', () => {
    const json = renderJSON(
      <NavigationItem size="m" mode="dark">
        Link text
      </NavigationItem>,
    )
    expect(json).toMatchSnapshot()
  })
})
