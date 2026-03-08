import { renderJSON } from 'test-utils'
import { Flex } from '@/base/atoms/grid/flex'

describe('Grid - Flex', () => {
  test('renders', () => {
    const json = renderJSON(<Flex>Test</Flex>)
    expect(json).toMatchSnapshot()
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(<Flex styles={{ bg: 'primary.1' }}>Test</Flex>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('renders children', () => {
    const json = renderJSON(
      <Flex>
        <p>Test 234</p>
      </Flex>,
    )
    expect(JSON.stringify(json.children)).toBe(
      '[{"type":"p","props":{},"children":["Test 234"]}]',
    )
  })
  test('renders container', () => {
    const json = renderJSON(<Flex container>Test</Flex>)
    expect(json).toMatchSnapshot()
  })
})
