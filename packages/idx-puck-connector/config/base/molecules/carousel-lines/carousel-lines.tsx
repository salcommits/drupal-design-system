import { ComponentConfig } from '@measured/puck'
import { CarouselLines } from '@idx/design-system/base/molecules/carousel-lines/carousel-lines'
import { Div } from '@idx/design-system/base/atoms/grid/div'

export const carouselLinesFields: ComponentConfig = {
  fields: {
    height: {
      type: 'custom',
      render: ({ onChange, value }) => {
        return (
          <>
            <h5>{'Height of slides'}</h5>
            <input
              type={'number'}
              min={1}
              max={8}
              defaultValue={value}
              onChange={(e) => onChange([e.target.value])}
            />
            px
          </>
        )
      },
    },
    borderRadius: {
      type: 'custom',
      render: ({ onChange, value }) => {
        return (
          <>
            <h5>{"Slides' border radius"}</h5>
            <input
              type={'number'}
              min={0}
              max={4}
              defaultValue={value}
              onChange={(e) => onChange([e.target.value])}
            />
            px
          </>
        )
      },
    },
    slides: {
      label: 'Slides',
      type: 'array',
      getItemSummary: (item) => item.title || 'New',
      arrayFields: {
        title: {
          label: 'Title',
          type: 'text',
        },
      },
    },
  },
  render: ({ mode, slides, height, borderRadius }) => {
    return (
      <Div styles={{ bg: mode == 'dark' ? 'base.1' : '' }}>
        <CarouselLines
          mode={mode}
          slides={slides}
          height={height}
          borderRadius={borderRadius}
        />
      </Div>
    )
  },
}
