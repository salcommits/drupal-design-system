import { render, screen } from '@testing-library/react'
import {
  QuoteImage,
  QuoteImagePropsType,
} from '@idx/design-system/components/body-content/quote/quote-image/quote-image'
import { MatchMediaMock } from 'match-media-mock'

interface MockWindow extends Window {
  matchMedia: MatchMediaMock
}

;(window as unknown as MockWindow).matchMedia.setConfig({
  type: 'screen',
  width: 1200,
})

describe('QuoteImage', () => {
  const image = {
    src: '/assets/images/common/placeholder_1312x700.png',
    alt: 'The placeholder image.',
  }

  const mockProps: QuoteImagePropsType = {
    image: image,
    quote:
      'Lorem ipsum dolor sit amet consectetur. Erat id ut ullamcorper condimentum aenean vitae. Sed at nisi mattis amet orci vel sit ultricies. Montes eget eros cursus in gravida accumsan sit dictum velit. Faucibus est nam lacus suscipit.',
    author: {
      title: 'Author',
      heading: { size: 's', level: 'h6' },
    },
    title: 'Title',
  }

  test('renders with default props', () => {
    const { container } = render(<QuoteImage {...mockProps} />)
    expect(container).toMatchSnapshot()
  })

  test('renders with medium size prop', () => {
    const { container } = render(<QuoteImage {...mockProps} size="m" />)
    expect(container).toMatchSnapshot()
  })

  test('renders with large size prop', () => {
    const { container } = render(<QuoteImage {...mockProps} size="l" />)
    expect(container).toMatchSnapshot()
  })

  test('renders with props of image position (left)', () => {
    const { container } = render(<QuoteImage {...mockProps} position="left" />)
    expect(container).toMatchSnapshot()
  })

  test('renders with props of image position (right)', () => {
    const { container } = render(<QuoteImage {...mockProps} position="right" />)
    expect(container).toMatchSnapshot()
  })

  test('renders with props of quote variation (left)', () => {
    const { container } = render(<QuoteImage {...mockProps} variation="left" />)
    expect(container).toMatchSnapshot()
  })

  test('renders with props of quote variation (center)', () => {
    const { container } = render(
      <QuoteImage {...mockProps} variation="center" />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with correct quote', () => {
    render(<QuoteImage {...mockProps} />)
    const quoteElement = screen.getByText(
      '“Lorem ipsum dolor sit amet consectetur. Erat id ut ullamcorper condimentum aenean vitae. Sed at nisi mattis amet orci vel sit ultricies. Montes eget eros cursus in gravida accumsan sit dictum velit. Faucibus est nam lacus suscipit.”',
    )
    expect(quoteElement).toBeInTheDocument()
  })

  test('renders with correct author', () => {
    render(<QuoteImage {...mockProps} />)
    const authorElement = screen.getByText('Author')
    expect(authorElement).toBeInTheDocument()
  })

  test('renders with correct title', () => {
    render(<QuoteImage {...mockProps} />)
    const titleElement = screen.getByText('Title')
    expect(titleElement).toBeInTheDocument()
  })
})
