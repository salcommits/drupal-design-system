import { Flex, FlexOnMouse } from '@/base/atoms/grid/flex'
import {
  BodyM,
  BodyS,
  DynamicHeadline,
  DynamicHeadingStyleType,
  SectionTitle,
} from '@/base/atoms/typography/typography'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ImageProps, Image } from '@/base/atoms/image/Image'
import React from 'react'
import { TextLink } from '@/base/molecules/buttons/buttons'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

type LinkProps = {
  url: string
  label: string
}

export type SignpostPropsType = {
  image: ImageProps
  section_title?: string
  title: TitleProps
  description?: string
  link: LinkProps
  size: 'small' | 'medium' | 'large'
}

export const Signpost = ({
  image,
  section_title,
  title,
  description,
  link,
  size,
}: SignpostPropsType) => {
  const [hovered, setHovered] = useState(false)
  const toggleHover = () => setHovered(!hovered)
  const router = useRouter()
  const sizeChecks = {
    large: size === 'large',
    medium: size === 'medium',
    small: size === 'small',
  }

  return (
    <FlexOnMouse
      variant={`signpost-${size}`}
      className={`signpost-${size}`}
      styles={{
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        gap: '0',
      }}
      onClick={() => {
        router.push(link.url)
      }}
      onMouseEnter={toggleHover}
      onMouseLeave={toggleHover}
    >
      <Flex
        className={`image-wrap ${hovered ? 'hovered' : ''}`}
        styles={{
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          gap: '10px',
        }}
      >
        <Image
          ratio={sizeChecks.large ? 5 / 3 : 1}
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
      <Flex
        className={`section-wrap ${hovered ? 'hovered' : ''}`}
        styles={{
          alignItems: 'flex-start',
          justifyContent: 'center',
          gap: sizeChecks.large
            ? '10px'
            : sizeChecks.medium
            ? 'small4'
            : '10px',
        }}
      >
        <Flex
          className="section"
          styles={{
            alignItems: 'flex-start',
            justifyContent:
              sizeChecks.medium || sizeChecks.small
                ? 'space-between'
                : 'center',
            gap: sizeChecks.large
              ? 'small2'
              : sizeChecks.medium
              ? '0'
              : 'unset',
          }}
        >
          <Flex
            className="section-content"
            styles={{
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              gap: 'small3',
            }}
          >
            {section_title && sizeChecks.large && (
              <SectionTitle color="white">{section_title}</SectionTitle>
            )}
            <DynamicHeadline
              color="white"
              heading={title.heading.level}
              size={title.heading.size}
            >
              {title.title}
            </DynamicHeadline>
            {description && sizeChecks.large && (
              <BodyM color="white">{description}</BodyM>
            )}
            {description && !sizeChecks.large && (
              <BodyS color="white">{description}</BodyS>
            )}
          </Flex>
          {link && !sizeChecks.small && (
            <TextLink mode={'dark'} href={link.url}>
              {link.label}
            </TextLink>
          )}
        </Flex>
        {link && sizeChecks.small && (
          <TextLink mode={'dark'} href={link.url}>
            {link.label}
          </TextLink>
        )}
      </Flex>
    </FlexOnMouse>
  )
}
