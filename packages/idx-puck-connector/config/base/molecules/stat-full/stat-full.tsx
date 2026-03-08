import { StatFullItem } from '@idx/design-system/base/molecules/stat-full/stat-full'
import { pictogramField } from '@idx/puck-connector/fields/pictograms/pictograms'
import { ComponentConfig } from '@measured/puck'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'

export const statFullFields: ComponentConfig = {
  fields: {
    pictogram: pictogramField,
    stat: {
      label: 'Stat value',
      type: 'text',
    },
    title: {
      label: 'Title',
      type: 'text',
    },
    body: {
      label: 'Body',
      type: 'textarea',
    },
    linkUrl: {
      label: 'Link URL',
      type: 'text',
    },
    linkText: {
      label: 'Link Label',
      type: 'text',
    },
    align: {
      type: 'radio',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
      ],
    },
  },
  render: ({ pictogram, stat, title, body, linkUrl, linkText, align }) => {
    return (
      <Grid>
        <Column width={[3]}>
          <StatFullItem
            pictogram={pictogram}
            stat={stat}
            title={title}
            body={body}
            link={linkUrl && linkText ? { url: linkUrl, text: linkText } : null}
            align={align}
          />
        </Column>
      </Grid>
    )
  },
}
