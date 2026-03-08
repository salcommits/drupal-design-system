import { ComponentConfig } from '@measured/puck'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { CarouselArrows } from '@idx/design-system/base/molecules/carousel-arrows/carousel-arrows'
import { useState } from 'react'

export const carouselArrowsFields: ComponentConfig = {
  fields: {
    total: {
      label: 'Total pages',
      type: 'number',
    },
  },
  defaultProps: {
    mode: 'light',
  },
  render: ({ total, mode }) => {
    const [current, setCurrent] = useState(1)
    const incrementCurrent = () =>
      current < total
        ? setCurrent((prevCurrent) => prevCurrent + 1)
        : setCurrent(1)

    const decrementCurrent = () =>
      current > 1
        ? setCurrent((prevCurrent) => prevCurrent - 1)
        : setCurrent(total)

    return (
      <Grid>
        <Column width={[3]}>
          <CarouselArrows
            current={current}
            onIncrement={incrementCurrent}
            onDecrement={decrementCurrent}
            total={total}
            mode={mode}
          />
        </Column>
      </Grid>
    )
  },
}
