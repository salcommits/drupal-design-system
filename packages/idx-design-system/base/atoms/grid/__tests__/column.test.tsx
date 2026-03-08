import { Column } from '@/base/atoms/grid/column'
import { renderJSON } from 'test-utils'
describe('Grid - Column', () => {
  test('renders', () => {
    const json = renderJSON(<Column>Test</Column>)
    expect(json).toMatchSnapshot()
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(<Column styles={{ bg: 'primary.1' }}>Test</Column>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('to span 12 columns by default', () => {
    const json = renderJSON(<Column>Test</Column>)
    expect(json).toHaveStyleRule('grid-column', 'span 12')
    expect(json).toHaveStyleRule('grid-column', 'span 12', {
      media: 'screen and (min-width: 1024px)',
    })
    expect(json).toHaveStyleRule('grid-column', 'span 12', {
      media: 'screen and (min-width: 768px)',
    })
  })
  test('to span 1 2 3 4 columns when used responsively', () => {
    const json = renderJSON(<Column width={[1, 2, 3, 4]}>Test</Column>)
    expect(json).toHaveStyleRule('grid-column', 'span 1')
    expect(json).toHaveStyleRule('grid-column', 'span 2', {
      media: 'screen and (min-width: 768px)',
    })
    expect(json).toHaveStyleRule('grid-column', 'span 3', {
      media: 'screen and (min-width: 1024px)',
    })
    expect(json).toHaveStyleRule('grid-column', 'span 4', {
      media: 'screen and (min-width: 1600px)',
    })
  })
  test('renders children', () => {
    const json = renderJSON(
      <Column>
        <p>Test 234</p>
      </Column>,
    )
    expect(JSON.stringify(json.children)).toBe(
      '[{"type":"p","props":{},"children":["Test 234"]}]',
    )
  })

  test('renders offset correctly', () => {
    const json = renderJSON(
      <Column offset={[0, 2, 4]} width={[2, 4, 6]}>
        Test
      </Column>,
    )
    expect(json).toMatchSnapshot()
  })
  test('applies offset 0 by default', () => {
    const json = renderJSON(<Column>Test</Column>)
    expect(json).not.toHaveStyleRule(
      'grid-column',
      expect.stringContaining('span'),
      {
        target: '.column.offset',
      },
    )
  })
})
