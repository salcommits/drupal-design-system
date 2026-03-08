import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@/fields/typography/dynamic-heading'
import RichTextField from '@/fields/rich-text/rich-text'
import { buttonFields, buttonsRender } from '@/fields/buttons/buttons'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { HtmlToJsx } from '@/fields/rich-text/html-to-jsx'
import { FooterSignpost } from '@idx/design-system/base/molecules/footer-signpost/footer-signpost'

export const footerSignpostFields: ComponentConfig = {
  fields: {
    title: {
      label: 'Title',
      type: 'text',
    },
    titleHeading: {
      ...dynamicHeadingStyleField,
      label: 'Title Heading',
    },
    body: {
      label: 'Body',
      ...RichTextField,
    },
    ...buttonFields(),
  },
  render: ({ title, titleHeading, body, label, variant, button }) => {
    return (
      <Grid>
        <Column width={[12, 8]}>
          <FooterSignpost
            title={{
              title: title,
              heading: titleHeading,
            }}
            body={body.length ? <HtmlToJsx html={body} /> : null}
            button={buttonsRender([{ label, variant, button }], 'light')[0]}
          />
        </Column>
      </Grid>
    )
  },
}
