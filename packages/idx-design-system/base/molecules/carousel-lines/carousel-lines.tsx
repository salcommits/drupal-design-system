import React from 'react'
import { useState } from 'react'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { Flex } from '@/base/atoms/grid/flex'
import { Button as TUIButton } from '@theme-ui/components'
import { Icon } from '@/base/atoms/icons/icons'

interface Slide {
  title: string
}

type Slides = Slide[]

export const CarouselLines = ({
  slides = [],
  mode = 'light',
  height = 4,
  borderRadius = 4,
}: {
  slides?: Slides
  mode?: ColorModesType
  height?: number
  borderRadius?: number
}) => {
  const visible = 5
  const start = 0

  // Selected tab via uid value (id).
  const [currentPosition, setPosition] = useState(0)

  // We need to keep indexes. In this case need to make temp array with correct data.
  const split = []
  slides.map((data, index) => {
    if (start <= index && index <= visible) {
      split[index] = data
    }
  })

  // Important!
  // You may to use {uid} value for update parent item.
  const prev = currentPosition === 0 ? split.length - 1 : +currentPosition - 1
  const next = currentPosition === split.length - 1 ? 0 : +currentPosition + 1
  return (
    <Flex variant={`carousel-lines-${mode}`}>
      {slides && (
        <TUIButton
          value={prev}
          onClick={() => setPosition(prev)}
          variant={`carousel-lines-arrow`}
        >
          <Icon
            name={`chevron_left`}
            mode={mode === 'dark' ? 'light' : 'dark'}
            height={20}
            width={20}
          />
        </TUIButton>
      )}

      <Flex className={'carousel-lines-items'} variant={`carousel-lines-items`}>
        {split.map((data, index) => (
          <TUIButton
            // uid from loop
            key={index}
            value={index}
            onClick={() => setPosition(index)}
            sx={{ height: height + 'px', borderRadius: borderRadius + 'px' }}
            className={
              'carousel-lines-item ' +
              (currentPosition === index ? 'active' : '')
            }
            variant={`carousel-lines-item-${mode}`}
          />
        ))}
      </Flex>

      {slides && (
        <TUIButton
          value={next}
          onClick={() => setPosition(next)}
          variant={`carousel-lines-arrow`}
        >
          <Icon
            name={`chevron_right`}
            mode={mode === 'dark' ? 'light' : 'dark'}
            height={20}
            width={20}
          />
        </TUIButton>
      )}
    </Flex>
  )
}
