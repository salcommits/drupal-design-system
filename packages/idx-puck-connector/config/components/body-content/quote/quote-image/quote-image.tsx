import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { QuoteImage } from '@idx/design-system/components/body-content/quote/quote-image/quote-image'
import { dynamicQuoteField } from '@idx/puck-connector/fields/typography/dynamic-quote'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const quoteImageFields: ComponentConfig = {
  fields: {
    position: {
      type: 'select',
      label: 'Image position',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
    },
    image: imageField(),
    imageAlt: {
      label: 'Image alt text',
      type: 'text',
    },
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
    heading: {
      level: 'h6',
      size: 's',
    },
    size: {
      variant: 'l',
      defaultValue: 'l',
    },
    position: 'left',
    variation: 'left',
  },
  render: ({
    image,
    imageAlt,
    quote,
    size,
    author,
    heading,
    title,
    position,
    variation,
  }) => {
    return (
      <QuoteImage
        image={{
          src: image,
          alt: imageAlt,
        }}
        quote={quote}
        author={{
          title: author,
          heading: heading,
        }}
        title={title}
        size={size.variant}
        position={position}
        variation={variation}
      />
    )
  },
}
