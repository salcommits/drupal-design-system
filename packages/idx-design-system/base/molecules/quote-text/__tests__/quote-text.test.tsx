import {
  QuoteText,
  QuoteTextPropsType,
} from '@idx/design-system/base/molecules/quote-text/quote-text'
import { renderJSON } from 'test-utils'

describe('QuoteText', () => {
  const mockProps: QuoteTextPropsType = {
    quote:
      'Lorem ipsum dolor sit amet consectetur. Erat id ut ullamcorper condimentum aenean vitae. Sed at nisi mattis amet orci vel sit ultricies. Montes eget eros cursus in gravida accumsan sit dictum velit. Faucibus est nam lacus suscipit.',
    author: {
      title: 'Author',
      heading: { size: 's', level: 'h6' },
    },
    title: 'Title',
  }

  test('renders with default settings', () => {
    const json = renderJSON(<QuoteText {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders with medium size', () => {
    const json = renderJSON(<QuoteText {...mockProps} size={'m'} />)
    expect(json).toMatchSnapshot()
  })

  test('renders with large size', () => {
    const json = renderJSON(<QuoteText {...mockProps} size={'l'} />)
    expect(json).toMatchSnapshot()
  })

  test('renders with left variation', () => {
    const json = renderJSON(<QuoteText {...mockProps} variation={'left'} />)
    expect(json).toMatchSnapshot()
  })

  test('renders with dark mode', () => {
    const json = renderJSON(<QuoteText {...mockProps} mode={'dark'} />)
    expect(json).toMatchSnapshot()
  })
})
