import React from 'react'
import {
  DynamicHeadingStyleType,
  DynamicHeadline,
} from '@/base/atoms/typography/typography'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { Flex } from '@/base/atoms/grid/flex'
import { Icon } from '@/base/atoms/icons/icons'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

type AccordionIndividualPropsType = {
  mode?: ColorModesType
  title: string
  heading?: DynamicHeadingStyleType
  isActive: boolean
  onClick?: () => void
}

export const AccordionIndividual = ({
  mode = 'light',
  title,
  heading,
  isActive,
  onClick,
}: AccordionIndividualPropsType) => {
  const titleText = title
  const titleHeading = heading || { size: 's', level: 'h6' }
  return (
    <Div variant={`accordion-header-${mode}`}>
      <Flex
        className={`accordion-header ${isActive ? 'active' : ''}`}
        onClick={onClick}
        styles={{
          display: 'inline-flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
        }}
      >
        <DynamicHeadline size={titleHeading.size} heading={titleHeading.level}>
          {titleText}
        </DynamicHeadline>
        <Icon
          mode={mode === 'dark' ? 'light' : 'dark'}
          name={isActive ? 'chevron_up' : 'chevron_down'}
          height={20}
          width={20}
        />
      </Flex>
    </Div>
  )
}
