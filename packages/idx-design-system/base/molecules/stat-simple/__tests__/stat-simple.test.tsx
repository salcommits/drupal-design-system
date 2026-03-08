import { renderJSON } from 'test-utils'
import { StatSimpleItem } from '@/base/molecules/stat-simple/stat-simple'

describe('Stat Simple', () => {
  test('renders', () => {
    const json = renderJSON(
      <StatSimpleItem stat="stat" body="body" align="left" />,
    )
    expect(json).toMatchSnapshot()
  })

  test('has correct css', () => {
    const json = renderJSON(
      <StatSimpleItem stat="stat title" body="body text" align="left" />,
    )
    expect(json).toMatchSnapshot()
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-1)')
  })

  test('has correct css for center align', () => {
    const json = renderJSON(<StatSimpleItem align="center" />)
    expect(json).toMatchSnapshot()
    expect(json).toHaveStyleRule('text-align', 'center')
  })

  test('has correct css for left align', () => {
    const json = renderJSON(<StatSimpleItem align="left" />)
    expect(json).toMatchSnapshot()
    expect(json).toHaveStyleRule('text-align', 'left')
  })
})
