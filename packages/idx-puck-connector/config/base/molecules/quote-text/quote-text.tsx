import { ComponentConfig } from '@measured/puck'
import { QuoteText } from '@idx/design-system/base/molecules/quote-text/quote-text'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { dynamicQuoteField } from '@idx/puck-connector/fields/typography/dynamic-quote'

export const quoteTextFields: ComponentConfig = {
  fields: {
    variation: {
      type: 'select',
      label: 'Variation',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
      ],
    },
    quote: {
      type: 'textarea',
      label: 'Quote',
    },
    size: dynamicQuoteField,
    author: {
      type: 'text',
      label: 'Title',
    },
    heading: dynamicHeadingStyleField,
    title: { type: 'text', label: 'Title' },
  },
  defaultProps: {
    mode: 'dark',
    heading: {
      size: 's',
      level: 'h6',
    },
    size: {
      variant: 'l',
      defaultValue: 'l',
    },
    variation: 'left',
  },
  render: ({ quote, author, heading, title, mode, size, variation }) => {
    return (
      <QuoteText
        quote={quote}
        author={{
          title: author,
          heading: heading,
        }}
        title={title}
        mode={mode}
        size={size.variant}
        variation={variation}
      />
    )
  },
}
