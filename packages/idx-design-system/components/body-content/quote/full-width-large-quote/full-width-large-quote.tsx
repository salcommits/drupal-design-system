import React from 'react'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import {
  DynamicHeadingStyleType,
  DynamicQuoteVariantType,
} from '@idx/design-system/base/atoms/typography/typography'
import { ColorModesType } from '@idx/design-system/base/atoms/colour/utils/colour'
import { QuoteText } from '@idx/design-system/base/molecules/quote-text/quote-text'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type FullWidthLargeQuotePropsType = {
  mode?: ColorModesType
  quote: string
  author?: TitleProps
  title?: string
  size?: DynamicQuoteVariantType
  variation?: 'left' | 'center'
}

export const FullWidthLargeQuote = ({
  mode = 'dark',
  quote,
  author,
  title,
  size = 'l',
  variation = 'left',
}: FullWidthLargeQuotePropsType) => {
  return (
    <Grid>
      <Column width={[8]} offset={[2]}>
        <Div variant={`full-width-large-quote`}>
          <QuoteText
            quote={quote}
            author={author}
            title={title}
            mode={mode}
            size={size}
            variation={variation}
          />
        </Div>
      </Column>
    </Grid>
  )
}
