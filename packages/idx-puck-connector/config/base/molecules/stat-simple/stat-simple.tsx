import { ComponentConfig } from '@measured/puck'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { StatSimpleItem } from '@idx/design-system/base/molecules/stat-simple/stat-simple'

export const statSimpleFields: ComponentConfig = {
  fields: {
    stat: {
      label: 'Stat value',
      type: 'text',
    },
    body: {
      label: 'Body',
      type: 'textarea',
    },
    align: {
      type: 'radio',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
      ],
    },
  },
  defaultProps: {
    mode: 'light',
    align: 'left',
  },
  render: ({ stat, body, align }) => {
    return (
      <Grid>
        <Column width={[4]}>
          <StatSimpleItem stat={stat} body={body} align={align} />
        </Column>
      </Grid>
    )
  },
}
