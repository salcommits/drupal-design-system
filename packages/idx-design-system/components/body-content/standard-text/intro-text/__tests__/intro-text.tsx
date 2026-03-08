import { render } from '@testing-library/react'
import { IntroText } from '@idx/design-system/components/body-content/standard-text/intro-text/intro-text'

describe('IntroText', () => {
  test('renders with default props', () => {
    const { container } = render(<IntroText />)
    expect(container).toMatchSnapshot()
  })

  test('renders with left text position', () => {
    const { container } = render(<IntroText variation={'left'} />)
    expect(container).toMatchSnapshot()
  })

  test('renders with center text position', () => {
    const { container } = render(<IntroText variation={'center'} />)
    expect(container).toMatchSnapshot()
  })
})
