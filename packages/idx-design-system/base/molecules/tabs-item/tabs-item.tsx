import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { Button as TUIButton } from '@theme-ui/components'
import React, { MouseEventHandler, ReactNode } from 'react'
import {
  DynamicHeadline,
  DynamicHeadingStyleType,
} from '@/base/atoms/typography/typography'

export const TabsItem = ({
  mode = 'light',
  active = false,
  value = 0,
  onClick,
  heading,
  children,
}: {
  mode?: ColorModesType
  active?: boolean
  value?: number
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
  heading?: DynamicHeadingStyleType
  children: ReactNode
}) => {
  const titleHeading = heading || { level: 'h6', size: 's' }
  return (
    <TUIButton
      onClick={onClick}
      value={value}
      className={'tabs-item ' + (active ? 'active' : '')}
      variant={`tabs-item-${mode}`}
    >
      <DynamicHeadline heading={titleHeading.level} size={titleHeading.size}>
        {children && children.toString().length > 90
          ? `${children.toString().slice(0, 87)}...`
          : children}
      </DynamicHeadline>
    </TUIButton>
  )
}
