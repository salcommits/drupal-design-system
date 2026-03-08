import React, { useState } from 'react'
import { Flex, FlexPropsType } from '@idx/design-system/base/atoms/grid/flex'
import { CategoryTag } from '@idx/design-system/base/molecules/category-tags/category-tags'
import {
  BodyM,
  BodyXs,
  DynamicHeadline,
  DynamicHeadingStyleType,
} from '@idx/design-system/base/atoms/typography/typography'
import { TextLink } from '@idx/design-system/base/molecules/buttons/buttons'
import { Image } from '@idx/design-system/base/atoms/image/Image'
import { useRouter } from 'next/navigation'

type ImageProps = {
  src: string
  alt: string
}

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

type CategoryProps = {
  title: string
  url: string
}

type LinkProps = {
  title: string
  url: string
}

type FlexProps = FlexPropsType & {
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export type NewsItemPropsType = {
  image: ImageProps
  title: TitleProps
  category: CategoryProps
  date: string
  body: string
  link: LinkProps
}

const FlexOnMouse: React.FunctionComponent<FlexProps> = (props) => {
  return <Flex {...props} />
}

export const NewsItem = ({
  image,
  title,
  category,
  date,
  body,
  link,
}: NewsItemPropsType) => {
  const [hovered, setHovered] = useState(false)
  const toggleHover = () => setHovered(!hovered)
  const router = useRouter()
  const stylesAlignItems = {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: 0,
  }
  const mode = hovered ? 'dark' : 'light'
  return (
    <FlexOnMouse
      variant={`news-item`}
      className={`news-item`}
      onClick={() => {
        router.push(link.url)
      }}
      onMouseEnter={toggleHover}
      onMouseLeave={toggleHover}
      styles={stylesAlignItems}
    >
      {image && (
        <Flex
          className={`image-wrap ${hovered ? 'hovered' : ''}`}
          styles={stylesAlignItems}
        >
          <Image
            ratio={5 / 3}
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
        </Flex>
      )}
      <Flex className={`text-wrap`} styles={stylesAlignItems}>
        <Flex className={`tag-date`}>
          <CategoryTag href={category.url} mode={mode}>
            {category.title}
          </CategoryTag>
          <BodyXs>{date}</BodyXs>
        </Flex>
        <Flex className={`text`} styles={stylesAlignItems}>
          {title && (
            <DynamicHeadline
              size={title.heading.size}
              heading={title.heading.level}
            >
              {title.title}
            </DynamicHeadline>
          )}
          {body && <BodyM>{body}</BodyM>}
        </Flex>
        <TextLink href={link.url} mode={mode}>
          {link.title}
        </TextLink>
      </Flex>
    </FlexOnMouse>
  )
}
