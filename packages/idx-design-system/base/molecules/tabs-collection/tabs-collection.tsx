import React from 'react'
import { useState } from 'react'
import {
  TabsArrowLeft,
  TabsArrowRight,
} from '@/base/molecules/tabs-arrow/tabs-arrow'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { TabsItem } from '@/base/molecules/tabs-item/tabs-item'
import { Flex } from '@/base/atoms/grid/flex'
import { useBreakpointIndex } from '@theme-ui/match-media'

interface Tab {
  title: string
}

type Tabs = Tab[]

export const TabsCollection = ({
  tabs = [],
  mode = 'light',
  visible = 5,
  from = 0,
  selected = 0,
}: {
  tabs?: Tabs
  mode?: ColorModesType
  visible?: number
  from?: number
  selected?: number
}) => {
  // Set state for the dynamic start and currentPosition values.
  // Value 'position' is the start position.
  const [start, setStart] = useState(from)
  // Selected tab via currentPosition value (id).
  const [currentPosition, setPosition] = useState(selected)

  // If mobile device, then change visible value to 2 elements.
  if (useBreakpointIndex() === 0) {
    visible = 2
  }

  // If tablet device, then change visible value to 3 elements.
  if (useBreakpointIndex() === 1) {
    visible = 3
  }

  // Update start position.
  if (currentPosition < +start) {
    setStart(+start - 1)
  } else if (currentPosition > +start + visible - 1) {
    setStart(+start + 1)
  }

  // We need to keep indexes. In this case need to make temp array with correct data.
  const split = []
  tabs.map((data, index) => {
    if (start <= index && index < +start + visible) {
      split[index] = data
    }
  })

  const prev = currentPosition === 0 ? tabs.length - 1 : +currentPosition - 1
  const next = currentPosition === tabs.length - 1 ? 0 : +currentPosition + 1
  return (
    <Flex variant={`tabs-collection-${mode}`}>
      {tabs && tabs.length > visible && (
        <TabsArrowLeft
          mode={mode}
          value={prev}
          onClick={() => setPosition(prev)}
        />
      )}

      <Flex className={'tabs-collection-items'}>
        {split.map((data, index) => (
          <TabsItem
            key={index}
            mode={mode}
            active={currentPosition === index}
            value={index}
            onClick={() => setPosition(index)}
          >
            {data.title}
          </TabsItem>
        ))}
      </Flex>

      {tabs && tabs.length > visible && (
        <TabsArrowRight
          mode={mode}
          value={next}
          onClick={() => setPosition(next)}
        />
      )}
    </Flex>
  )
}
