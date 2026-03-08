import { Caption } from '@idx/design-system/base/molecules/caption/caption'
import { ComponentConfig } from '@measured/puck'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import {
  buttonsField,
  buttonsRender,
} from '@idx/puck-connector//fields/buttons/buttons'
import { dynamicHeadingStyleField } from '@idx/puck-connector//fields/typography/dynamic-heading'

export const captionFields: ComponentConfig = {
  fields: {
    title: {
      label: 'Title',
      type: 'text',
    },
    heading: dynamicHeadingStyleField,
    body: {
      label: 'Body',
      type: 'textarea',
    },
    buttons: buttonsField(),
  },
  defaultProps: {
    mode: 'light',
  },
  render: ({ title, heading, body, buttons }) => {
    return (
      <Grid>
        <Column width={[12, 12, 12]}>
          <Caption
            title={{
              title: title,
              heading: heading,
            }}
            body={body}
          >
            {buttonsRender(buttons)}
          </Caption>
        </Column>
      </Grid>
    )
  },
}
