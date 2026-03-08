import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import {
  buttonsField,
  buttonsRender,
} from '@idx/puck-connector/fields/buttons/buttons'
import { IntroText } from '@idx/design-system/components/body-content/standard-text/intro-text/intro-text'
import { HtmlToJsx } from '@/fields/rich-text/html-to-jsx'
import RichTextField from '@/fields/rich-text/rich-text'

export const IntroTextFields: ComponentConfig = {
  fields: {
    variation: {
      type: 'select',
      label: 'Variation',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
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
    variation: 'left',
    mode: 'light',
  },
  render: ({
    sectionTitle,
    mainTitle,
    mainTitleHeading,
    body,
    variation,
    buttons,
    mode,
  }) => {
    return (
      <IntroText
        sectionTitle={sectionTitle}
        mainTitle={{
          title: mainTitle,
          heading: mainTitleHeading,
        }}
        body={<HtmlToJsx html={body} />}
        variation={variation}
      >
        {buttonsRender(buttons, mode)}
      </IntroText>
    )
  },
}
