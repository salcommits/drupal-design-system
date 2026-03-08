import { IntroText } from '@idx/design-system/base/molecules/intro-text/intro-text'
import { ComponentConfig } from '@measured/puck'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { buttonsField, buttonsRender } from '@/fields/buttons/buttons'
import { dynamicHeadingStyleField } from '@/fields/typography/dynamic-heading'
import RichTextField from '@/fields/rich-text/rich-text'
import { HtmlToJsx } from '@/fields/rich-text/html-to-jsx'

export const introTextFields: ComponentConfig = {
  fields: {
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
  render: ({ sectionTitle, mainTitle, mainTitleHeading, body, buttons }) => {
    return (
      <Grid>
        <Column width={[12, 8]}>
          <IntroText
            sectionTitle={sectionTitle}
            mainTitle={{
              title: mainTitle,
              heading: mainTitleHeading,
            }}
            body={<HtmlToJsx html={body} />}
          >
            {buttonsRender(buttons)}
          </IntroText>
        </Column>
      </Grid>
    )
  },
}
