import { ComponentConfig } from '@measured/puck'
import { MultipleSignposts } from '@idx/design-system/components/signposts/signpost-combinations/multiple-signposts/multiple-signposts'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const multipleSignpostsFields: ComponentConfig = {
  fields: {
    signpostsData: {
      type: 'array',
      label: 'Multiple signpost',
      getItemSummary: (item) => item.label || 'Signpost',
      arrayFields: {
        image: imageField(),
        imageAlt: {
          label: 'Image alt text',
          type: 'text',
        },
        sectionTitle: {
          label: 'Section title',
          type: 'text',
        },
        title: {
          label: 'Title',
          type: 'text',
        },
        heading: dynamicHeadingStyleField,
        description: {
          label: 'Description',
          type: 'textarea',
        },
        linkTitle: {
          label: 'Link title',
          type: 'text',
        },
        linkUrl: {
          label: 'Link URL',
          type: 'text',
        },
      },
    },
    variation: {
      type: 'select',
      label: 'Variation',
      options: [
        { label: 'Large x2', value: 'large-two' },
        { label: 'Large x3', value: 'large-three' },
      ],
    },
  },
  render: ({ signpostsData, variation }) => {
    return (
      <MultipleSignposts signpostsData={signpostsData} variation={variation} />
    )
  },
}
