import { ExpandableContent } from '@idx/design-system/base/molecules/expandable-content/expandable-content'
import { ComponentConfig } from '@measured/puck'
import { buttonsField, buttonsRender } from '@/fields/buttons/buttons'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const expandableContentFields: ComponentConfig = {
  fields: {
    bodyL: { type: 'text', label: 'Large Body' },
    image: imageField(),
    imageAlt: { type: 'text', label: 'Image Alt' },
    stats: {
      type: 'array',
      label: 'Stats',
      getItemSummary: (item) => item.statTitle || 'Stat',
      arrayFields: {
        statFigure: { type: 'text', label: 'Stat Figure' },
        statTitle: { type: 'text', label: 'Stat Title' },
      },
    },
    bodyS: { type: 'text', label: 'Small Body' },
    buttons: buttonsField(),
    quote: { type: 'text', label: 'Quote' },
    quoteAuthor: { type: 'text', label: 'Quote Author' },
    quoteRole: { type: 'text', label: 'Quote Role' },
  },
  render: ({
    bodyL,
    image,
    imageAlt,
    stats,
    bodyS,
    buttons,
    mode,
    quote,
    quoteAuthor,
    quoteRole,
  }) => {
    return (
      <ExpandableContent
        bodyL={bodyL}
        image={{
          src: image,
          alt: imageAlt,
        }}
        stats={stats.map(({ statFigure, statTitle }) => ({
          statFigure: statFigure,
          statTitle: statTitle,
        }))}
        quote={{ quote, quoteAuthor, quoteRole }}
        buttons={buttonsRender(buttons, mode)}
        bodyS={bodyS}
      />
    )
  },
}
