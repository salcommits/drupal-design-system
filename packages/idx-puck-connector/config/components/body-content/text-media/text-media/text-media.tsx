import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import {
  buttonsField,
  buttonsRender,
} from '@idx/puck-connector/fields/buttons/buttons'
import { TextMedia } from '@idx/design-system/components/body-content/text-media/text-media/text-media'
import { HtmlToJsx } from '@/fields/rich-text/html-to-jsx'
import RichTextField from '@/fields/rich-text/rich-text'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const TextMediaFields: ComponentConfig = {
  fields: {
    image: imageField(),
    imageAlt: {
      label: 'Image alt text',
      type: 'text',
    },
    variation: {
      type: 'select',
      label: 'Variation',
      options: [
        { label: 'Text left (50/50)', value: 'text-left-5050' },
        { label: 'Text right (50/50)', value: 'text-right-5050' },
        { label: 'Text left (40/60)', value: 'text-left-4060' },
        { label: 'Text right (60/40)', value: 'text-right-6040' },
      ],
    },
    sectionTitle: {
      label: 'Section title',
      type: 'text',
    },
    mainTitle: {
      label: 'Title',
      type: 'text',
    },
    mainTitleHeading: dynamicHeadingStyleField,
    body: {
      label: 'Body',
      ...RichTextField,
    },
    buttons: buttonsField(),
  },
  defaultProps: {
    variation: 'text-left-5050',
  },
  render: ({
    image,
    imageAlt,
    sectionTitle,
    mainTitle,
    mainTitleHeading,
    body,
    buttons,
    mode,
    variation,
  }) => {
    return (
      <TextMedia
        image={{
          src: image,
          alt: imageAlt,
        }}
        sectionTitle={sectionTitle}
        mainTitle={{
          title: mainTitle,
          heading: mainTitleHeading,
        }}
        variation={variation}
        body={<HtmlToJsx html={body} />}
      >
        {buttonsRender(buttons, mode)}
      </TextMedia>
    )
  },
}
