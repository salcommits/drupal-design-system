import { Div } from '@/base/atoms/grid/div'
import { renderJSON } from 'test-utils'
describe('Grid - Div', () => {
  test('renders', () => {
    const json = renderJSON(<Div>Test</Div>)
    expect(json).toMatchSnapshot()
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(<Div styles={{ bg: 'primary.1' }}>Test</Div>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('renders children', () => {
    const json = renderJSON(
      <Div>
        <p>Test 234</p>
      </Div>,
    )
    expect(JSON.stringify(json.children)).toBe(
      '[{"type":"p","props":{},"children":["Test 234"]}]',
    )
  })
  test('renders container', () => {
    const json = renderJSON(<Div container>Test</Div>)
    expect(json).toMatchSnapshot()
  })
})
