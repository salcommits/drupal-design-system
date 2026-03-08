import { ComponentConfig } from '@measured/puck'
import { Signpost } from '@idx/design-system/base/molecules/signpost/signpost'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const signpostMediumFields: ComponentConfig = {
  fields: {
    image: imageField(),
    imageAlt: {
      label: 'Image alt text',
      type: 'text',
    },
    title: {
      label: 'Title',
      type: 'text',
    },
    titleHeading: dynamicHeadingStyleField,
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
  defaultProps: {
    size: 'large',
  },
  render: ({
    image,
    imageAlt,
    title,
    titleHeading,
    description,
    linkUrl,
    linkTitle,
  }) => {
    return (
      <Grid>
        <Column width={[6]}>
          <Signpost
            size="medium"
            image={{
              src: image,
              alt: imageAlt,
            }}
            title={{
              title: title,
              heading: titleHeading,
            }}
            description={description}
            link={{
              url: linkUrl,
              label: linkTitle,
            }}
          />
        </Column>
      </Grid>
    )
  },
}
