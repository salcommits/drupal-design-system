import { render } from '@testing-library/react'
import { renderJSON } from 'test-utils'
import {
  FullWidthLargeQuote,
  FullWidthLargeQuotePropsType,
} from '@idx/design-system/components/body-content/quote/full-width-large-quote/full-width-large-quote'

describe('FullWidthLargeQuote', () => {
  const mockProps: FullWidthLargeQuotePropsType = {
    quote:
      'Lorem ipsum dolor sit amet consectetur. Erat id ut ullamcorper condimentum aenean vitae. Sed at nisi mattis amet orci vel sit ultricies. Montes eget eros cursus in gravida accumsan sit dictum velit. Faucibus est nam lacus suscipit.',
    author: {
      title: 'Author',
      heading: { size: 's', level: 'h6' },
    },
    title: 'Title',
  }

  test('render with default props', () => {
    const { container } = render(<FullWidthLargeQuote {...mockProps} />)
    expect(container).toMatchSnapshot()
  })

  test('renders with medium size', () => {
    const json = renderJSON(<FullWidthLargeQuote {...mockProps} size={'m'} />)
    expect(json).toMatchSnapshot()
  })

  test('renders with large size', () => {
    const json = renderJSON(<FullWidthLargeQuote {...mockProps} size={'l'} />)
    expect(json).toMatchSnapshot()
  })

  test('renders with left variation', () => {
    const json = renderJSON(
      <FullWidthLargeQuote {...mockProps} variation={'left'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with dark mode', () => {
    const json = renderJSON(
      <FullWidthLargeQuote {...mockProps} mode={'dark'} />,
    )
    expect(json).toMatchSnapshot()
  })
})
