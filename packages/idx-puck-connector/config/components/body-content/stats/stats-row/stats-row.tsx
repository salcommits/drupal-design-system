import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@/fields/typography/dynamic-heading'
import { pictogramField } from '@idx/puck-connector/fields/pictograms/pictograms'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { StatsRow } from '@idx/design-system/base/molecules/stats-row/stats-row'

export const StatsRowFields: ComponentConfig = {
  fields: {
    title: {
      label: 'Title',
      type: 'text',
    },
    titleHeading: dynamicHeadingStyleField,
    intro: {
      label: 'Intro',
      type: 'text',
    },
    align: {
      label: 'Text Alignment',
      type: 'radio',
      options: [
        {
          label: 'Left',
          value: 'left',
        },
        {
          label: 'Center',
          value: 'center',
        },
      ],
    },
    stats: {
      type: 'array',
      label: 'Stats',
      getItemSummary: (item) => item.title || 'Stat',
      arrayFields: {
        pictogram: pictogramField,
        stat: { type: 'text', label: 'Stat' },
        title: { type: 'text', label: 'Title' },
        body: { type: 'textarea', label: 'Body' },
        linkUrl: { type: 'text', label: 'Link URL' },
        linkText: { type: 'text', label: 'Link Title' },
      },
    },
  },
  defaultProps: {
    align: 'center',
  },
  render: ({ stats, title, titleHeading, intro, align }) => {
    // Formatting link data to be passed to StatFullItem.
    stats = stats.map((stat) => {
      return {
        ...stat,
        link: {
          url: stat.linkUrl,
          text: stat.linkText,
        },
      }
    })
    return (
      <Grid>
        <Column width={[12]}>
          <StatsRow
            stats={stats}
            title={{
              title: title,
              heading: titleHeading,
            }}
            intro={intro}
            align={align}
          />
        </Column>
      </Grid>
    )
  },
}
