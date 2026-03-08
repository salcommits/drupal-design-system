import { IntroText as IntroTextElement } from '@idx/design-system/base/molecules/intro-text/intro-text'
import { DynamicHeadingStyleType } from '@idx/design-system/base/atoms/typography/typography'
import { ReactElement, ReactNode } from 'react'
import { Image, ImageProps } from '@idx/design-system/base/atoms/image/Image'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { Div } from '@idx/design-system/base/atoms/grid/div'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type TextMediaType = {
  image: ImageProps
  sectionTitle?: string
  mainTitle?: TitleProps
  body?: ReactElement
  variation?:
    | 'text-left-5050'
    | 'text-right-5050'
    | 'text-left-4060'
    | 'text-right-6040'
  children?: ReactNode
}

export const TextMedia = ({
  image,
  sectionTitle,
  mainTitle,
  body,
  variation = 'text-left-5050',
  children,
}: TextMediaType) => {
  const columnImageSize = [12, 12, 6]
  const columnTextSize = [12, 12, 5]
  const columnOffset = [0, 0, 1]

  const textPosition = variation.split('-')[1]
  const size = variation.split('-')[2]

  if (size === '4060' || size === '6040') {
    columnImageSize[2] = 7
    columnTextSize[2] = 4
  }

  return (
    <Div variant={`text-media`}>
      <Grid variant={'nested'} className={`grid-wrap`}>
        <Column
          width={columnImageSize}
          offset={textPosition === 'right' ? [] : columnOffset}
        >
          <Div className={`image-wrap`}>
            <Image
              ratio={1.5}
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
          offset={textPosition === 'right' ? columnOffset : []}
          styles={{
            order: textPosition === 'left' ? ['-1', '-1'] : null,
          }}
        >
          <Div className={`text-wrap`}>
            <IntroTextElement
              sectionTitle={sectionTitle}
              mainTitle={mainTitle}
              body={body}
            >
              {children}
            </IntroTextElement>
          </Div>
        </Column>
      </Grid>
    </Div>
  )
}
