import React from 'react'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import {
  DynamicQuoteVariantType,
  DynamicHeadingStyleType,
} from '@idx/design-system/base/atoms/typography/typography'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { Image } from '@idx/design-system/base/atoms/image/Image'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import { QuoteText } from '@idx/design-system/base/molecules/quote-text/quote-text'

type ImageProps = {
  src: string
  alt: string
}

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type QuoteImagePropsType = {
  image: ImageProps
  quote: string
  author?: TitleProps
  title?: string
  size?: DynamicQuoteVariantType
  variation?: 'left' | 'center'
  position?: 'left' | 'right'
}

export const QuoteImage = ({
  image,
  quote,
  author,
  title,
  size = 'm',
  variation = 'left',
  position = 'left',
}: QuoteImagePropsType) => {
  const columnImageSize = [12, 4, 4]
  const columnTextSize = [12, 8, 8]

  return (
    <Div variant={`quote-image`}>
      <Grid className={'grid-wrap'}>
        <Column width={columnImageSize}>
          <Div className={`image-wrap`}>
            <Image
              ratio={1}
              src={image.src}
              alt={image.alt}
              imageProps={{
                sx: {
                  layout: 'fill',
                  objectFit: 'cover',
                  objectPosition: 'top',
                },
              }}
            />
          </Div>
        </Column>
        <Column
          width={columnTextSize}
          styles={{
            order: position === 'right' ? [null, '-1'] : null,
          }}
        >
          <Flex className={'text-wrap'}>
            <QuoteText
              quote={quote}
              author={author}
              title={title}
              size={size}
              variation={variation}
            />
          </Flex>
        </Column>
      </Grid>
    </Div>
  )
}
