import {
  BodyL,
  BodyS,
  BodySBold,
  QuoteM,
} from '@/base/atoms/typography/typography'
import Image from 'next/image'
import { Flex } from '@/base/atoms/grid/flex'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { StatSimpleItem } from '@/base/molecules/stat-simple/stat-simple'
import { ReactNode } from 'react'
import { ImageProps } from '@/base/atoms/image/Image'

type BodyL = string

type Stat = {
  statFigure: string
  statTitle: string
}

type BodyS = string

type Quote = {
  quote: string
  quoteAuthor: string
  quoteRole: string
}

export type ExpandableContentPropsType = {
  bodyL: BodyL
  image: ImageProps
  stats: Stat[]
  bodyS: BodyS
  buttons: ReactNode
  quote: Quote
}

export const ExpandableContent = ({
  bodyL,
  image,
  stats,
  buttons,
  quote,
  bodyS,
}: ExpandableContentPropsType) => {
  const imageHeight = 300
  const imageWidth = 396

  return (
    <Flex
      variant={`expandable-content`}
      styles={{
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 'medium4',
      }}
    >
      {bodyL && <BodyL>{bodyL}</BodyL>}

      {image && (
        <Div className="expandable-content-image">
          <Image
            src={image.src}
            alt={image.alt}
            width={imageWidth}
            height={imageHeight}
            sizes="(min-width: 768px) 50vw, 50vw"
          />
        </Div>
      )}

      {stats && stats.length > 0 && (
        <Flex
          className="expandable-content-stats"
          styles={{
            justifyContent: 'space-between',
          }}
        >
          {stats.map(({ statFigure, statTitle }, index) => (
            <StatSimpleItem
              key={`stat-${index}`}
              stat={statFigure}
              body={statTitle}
            />
          ))}
        </Flex>
      )}

      {bodyS && (
        <Div>
          <Div>
            <BodyS>{bodyS}</BodyS>
          </Div>
          <Div className="expandable-content-buttons">{buttons}</Div>
        </Div>
      )}

      {quote.quote && (
        <Div>
          <QuoteM>&#8220;{quote.quote}&#8221;</QuoteM>
          {quote.quoteAuthor && quote.quoteRole && (
            <Flex
              className="expandable-content-quote"
              styles={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}
            >
              <BodySBold>{quote.quoteAuthor},</BodySBold>
              <BodyS>{quote.quoteRole}</BodyS>
            </Flex>
          )}
        </Div>
      )}
    </Flex>
  )
}
