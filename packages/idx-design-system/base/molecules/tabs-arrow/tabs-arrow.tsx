import { Icon } from '@/base/atoms/icons/icons'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { Button as TUIButton } from '@theme-ui/components'
import { MouseEventHandler } from 'react'

export const TabsArrowLeft = ({
  mode = 'light',
  onClick,
  value = 0,
}: {
  mode?: ColorModesType
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
  value?: number
}) => {
  return (
    <TUIButton onClick={onClick} value={value} variant={`tabs-arrow`}>
      <Icon
        name="chevron_left"
        mode={mode === 'dark' ? 'light' : 'dark'}
        height={20}
        width={20}
      />
    </TUIButton>
  )
}

export const TabsArrowRight = ({
  mode = 'light',
  onClick,
  value = 0,
}: {
  mode?: ColorModesType
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
  value?: number
}) => {
  return (
    <TUIButton onClick={onClick} value={value} variant={`tabs-arrow`}>
      <Icon
        name="chevron_right"
        mode={mode === 'dark' ? 'light' : 'dark'}
        height={20}
        width={20}
      />
    </TUIButton>
  )
}
