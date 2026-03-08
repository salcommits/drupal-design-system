import { Logo } from '@/base/molecules/logo/logo'
import { renderJSON } from 'test-utils'
describe('Logo', () => {
  test('renders', () => {
    const json = renderJSON(<Logo alt="Logo alt" height={80} width={176} />)
    expect(json).toMatchSnapshot()
  })
  test('is light mode', () => {
    const json = renderJSON(
      <Logo alt="Logo alt" height={80} width={176} mode="light" />,
    )
    expect(json.children[0].props.src).toBe('/assets/logo/logo-light.svg')
  })
  test('can have png extension', () => {
    const json = renderJSON(
      <Logo alt="Logo alt" height={80} width={176} ext="png" />,
    )
    expect(json.children[0].props.src).toContain('.png')
  })
  test("can't span more than 224px", () => {
    const json = renderJSON(<Logo alt="Logo alt" height={80} width={176} />)
    expect(json).toHaveStyleRule('max-width', '224px')
  })
})
