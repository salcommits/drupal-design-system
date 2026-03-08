import { Icon } from '@/base/atoms/icons/icons'
import { renderJSON } from 'test-utils'

describe('Icons', () => {
  test('renders', () => {
    const json = renderJSON(
      <Icon name="test" mode="light" height={100} width={100} />,
    )
    expect(json).toMatchSnapshot()
  })
  test('is dark mode', () => {
    const json = renderJSON(
      <Icon name="test" mode="light" height={100} width={100} />,
    )
    expect(json.children[0].props.src).toBe('/assets/icons/icon-test-light.svg')
  })
})
