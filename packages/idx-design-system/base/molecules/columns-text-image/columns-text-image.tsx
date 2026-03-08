import { Column } from '@/base/atoms/grid/column'
import { Flex } from '@/base/atoms/grid/flex'
import {
  BodyM,
  DynamicHeadline,
  DynamicHeadingStyleType,
} from '@/base/atoms/typography/typography'
import { Image, ImageProps } from '@/base/atoms/image/Image'
import { ReactElement } from 'react'

type Title = {
  title: string
  heading?: DynamicHeadingStyleType
}

type ColumnsTextImageType = {
  columns?: 2 | 3
  image: ImageProps
  title: Title
  body?: ReactElement
}

export const ColumnsTextImage = ({
  columns = 2,
  image,
  title,
  body,
}: ColumnsTextImageType) => {
  const isSmall = columns === 3
  const noPadding = isSmall ? 0 : 'small1'
  const gap = isSmall ? 'small4' : 'small3'
  const columnWidth = [12, 12 / columns]
  const heading = title.heading || { size: 'm', level: 'h5' }

  const titleText =
    title.title.length > 60 ? title.title.substring(0, 57) + '...' : title.title

  return (
    <Column width={columnWidth}>
      <Image
        ratio={4 / 3}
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
      <Flex
        styles={{
          flexDirection: 'column',
          alignItems: 'flex-start',
          p: 'small1',
          pl: noPadding,
          pr: noPadding,
          gap: gap,
        }}
      >
        <DynamicHeadline heading={heading.level} size={heading.size}>
          {titleText}
        </DynamicHeadline>
        <BodyM>{body && body}</BodyM>
      </Flex>
    </Column>
  )
}
