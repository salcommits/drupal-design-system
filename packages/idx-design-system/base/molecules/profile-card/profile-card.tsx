import { Flex, FlexOnMouse } from '@/base/atoms/grid/flex'
import { Image, ImageProps } from '@/base/atoms/image/Image'
import {
  BodyXs,
  DynamicHeadingTitleProps,
  DynamicHeadline,
} from '@/base/atoms/typography/typography'
import { useState } from 'react'
import { Button } from '@/base/molecules/buttons/buttons'
import { Div } from '@/base/atoms/grid/div'
import SvgImage from 'next/image'
import { useBreakpointIndex } from '@theme-ui/match-media'

export type ProfileCardProps = {
  name: DynamicHeadingTitleProps
  title?: string
  image: ImageProps
  button: {
    variant: string
    iconLeft?: string
    iconRight?: string
    label?: string
  }
}

export const ProfileCard = ({
  name,
  title,
  image,
  button,
}: ProfileCardProps) => {
  const [isActive, setIsActive] = useState(false)
  const [hovered, setHovered] = useState(false)
  const toggleHover = () => setHovered(!hovered)
  const toggleActive = () => setIsActive(!isActive)

  // Inverse text color based on active state.
  const textColor = isActive ? 'base.5' : 'base.1'
  // Set dark variant to button if card is active.
  const buttonVariant = isActive ? '-dark' : ''
  const mediaBreakpoint = useBreakpointIndex()
  const buttonLabel = button.label || 'Learn more'
  return (
    <FlexOnMouse
      variant="profile-card"
      className="profile-card"
      styles={{ gap: 0 }}
      onClick={toggleActive}
      onMouseEnter={toggleHover}
      onMouseLeave={toggleHover}
    >
      <Div className="profile-card--image">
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
      <Flex
        className={`profile-card--content ${isActive ? 'active' : ''} ${
          hovered && mediaBreakpoint >= 2 ? 'hovered' : ''
        }`}
      >
        <Flex className="profile-card--text">
          <DynamicHeadline
            heading={name.heading.level}
            color={textColor}
            size={name.heading.size}
          >
            {name.title}
          </DynamicHeadline>
          {title && (
            <BodyXs className="profile-card--title" color={textColor}>
              {title}
            </BodyXs>
          )}
        </Flex>
        <Div className="profile-card--button">
          <Button
            variant={button.variant + buttonVariant}
            iconLeft={button.iconLeft}
            iconRight={isActive ? 'close' : button.iconRight}
          >
            {isActive ? 'Close' : buttonLabel}
          </Button>
        </Div>
      </Flex>
      <Div className={`profile-card--spacer ${isActive ? 'active' : ''}`}>
        <SvgImage
          src="/assets/icons/icon-profile-arrow.svg"
          alt="profile-arrow-icon"
          height={24}
          width={36}
        />
      </Div>
    </FlexOnMouse>
  )
}
