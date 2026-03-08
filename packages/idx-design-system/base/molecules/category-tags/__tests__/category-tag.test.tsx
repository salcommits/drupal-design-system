import { CategoryTag } from '@/base/molecules/category-tags/category-tags'
import { renderJSON } from 'test-utils'
describe('Text links (light)', () => {
  test('renders', () => {
    const json = renderJSON(<CategoryTag>Link text</CategoryTag>)
    expect(json).toMatchSnapshot()
  })
  test('Link url works as expected', () => {
    const json = renderJSON(<CategoryTag href="test">Link text</CategoryTag>)
    expect(json).toMatchSnapshot()
  })
  test('Link target works as expected', () => {
    const json = renderJSON(
      <CategoryTag href="test" target="_blank">
        Link text
      </CategoryTag>,
    )
    expect(json).toMatchSnapshot()
  })
  test('has correct css for light mode', () => {
    const json = renderJSON(<CategoryTag>Link text</CategoryTag>)
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-1)')
    expect(json).toHaveStyleRule('outline', '1px solid')
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('has correct css for light mode hover state', () => {
    const json = renderJSON(<CategoryTag>Link text</CategoryTag>)
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-tints-dark-50)',
      {
        target: ':hover',
      },
    )
  })
  test('has correct css for light mode hover state', () => {
    const json = renderJSON(<CategoryTag>Link text</CategoryTag>)
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
  })
})
describe('Text links (dark)', () => {
  test('renders', () => {
    const json = renderJSON(<CategoryTag mode="dark">Link text</CategoryTag>)
    expect(json).toMatchSnapshot()
  })
  test('has correct css for dark mode', () => {
    const json = renderJSON(<CategoryTag mode="dark">Link text</CategoryTag>)
    // @TODO fix Jest error with children in emotion
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)')
    expect(json).toHaveStyleRule('outline', '1px solid')
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-5)',
    )
  })
  test('has correct css for dark mode hover state', () => {
    const json = renderJSON(<CategoryTag mode="dark">Link text</CategoryTag>)
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-tints-light-50)',
      {
        target: ':hover',
      },
    )
  })
  test('has correct css for dark mode hover state', () => {
    const json = renderJSON(<CategoryTag mode="dark">Link text</CategoryTag>)
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
  })
})
