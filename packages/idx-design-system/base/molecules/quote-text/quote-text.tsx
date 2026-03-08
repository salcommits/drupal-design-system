import React from 'react'
import {
  BodyS,
  DynamicHeadline,
  DynamicHeadingStyleType,
  DynamicQuote,
  DynamicQuoteVariantType,
} from '@idx/design-system/base/atoms/typography/typography'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { ColorModesType } from '@idx/design-system/base/atoms/colour/utils/colour'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type QuoteTextPropsType = {
  quote: string
  author?: TitleProps
  title?: string
  mode?: ColorModesType
  size?: DynamicQuoteVariantType
  variation?: 'left' | 'center'
}

export const QuoteText = ({
  quote,
  author,
  title,
  mode = 'dark',
  size = 'l',
  variation = 'left',
}: QuoteTextPropsType) => {
  return (
    <Flex variant={`quote-text-${mode}`}>
      <Flex className={`quote-text quote-position-${variation}`}>
        <Div className={`quote-text-quote`}>
          <DynamicQuote variant={size}>&#8220;{quote}&#8221;</DynamicQuote>
        </Div>
        <Flex className={`quote-text-author quote-position-${variation}`}>
          {author && (
            <DynamicHeadline
              heading={author.heading.level}
              size={author.heading.size}
            >
              {author.title}
            </DynamicHeadline>
          )}
          {title && <BodyS>{title}</BodyS>}
        </Flex>
      </Flex>
    </Flex>
  )
}
