import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { dynamicQuoteField } from '@idx/puck-connector/fields/typography/dynamic-quote'
import { FullWidthLargeQuote } from '@idx/design-system/components/body-content/quote/full-width-large-quote/full-width-large-quote'

export const fullWidthLargeQuoteFields: ComponentConfig = {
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
      level: 'h6',
      size: 's',
    },
    size: {
      variant: 'l',
      defaultValue: 'l',
    },
  },
  render: ({ quote, author, heading, title, mode, size, variation }) => {
    return (
      <FullWidthLargeQuote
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
