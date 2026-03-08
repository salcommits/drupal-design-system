import { Icon } from '@/base/atoms/icons/icons'
import { Link as TUILink } from 'theme-ui'
import Link from 'next/link'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { MouseEventHandler } from 'react'
import { ActionButton } from '@/base/molecules/buttons/buttons'

type ArrowsButtonsPropsType = {
  href?: string
  mode?: ColorModesType
  transparent?: boolean
  onClick?: MouseEventHandler<HTMLAnchorElement> | undefined
  height?: number
  width?: number
}

export const ArrowButtonLeft = ({
  href = '#',
  mode = 'light',
  transparent = false,
  onClick = undefined,
  height = 20,
  width = 20,
}: ArrowsButtonsPropsType) => {
  return (
    <Link
      {...(onClick ? { scroll: false } : { legacyBehavior: true })}
      href={href}
      passHref
    >
      {onClick ? (
        <ActionButton
          title={'Previous page'}
          onClick={onClick}
          variant={
            transparent
              ? `arrows-buttons-transparent-${mode}`
              : `arrows-buttons-${mode}`
          }
        >
          <Icon
            name="chevron_left"
            mode={transparent ? (mode === 'dark' ? 'light' : 'dark') : mode}
            height={20}
            width={20}
          />
        </ActionButton>
      ) : (
        <TUILink
          variant={
            transparent
              ? `arrows-buttons-transparent-${mode}`
              : `arrows-buttons-${mode}`
          }
        >
          <Icon
            name="chevron_left"
            mode={transparent ? (mode === 'dark' ? 'light' : 'dark') : mode}
            height={height}
            width={width}
          />
        </TUILink>
      )}
    </Link>
  )
}

export const ArrowButtonRight = ({
  href = '#',
  mode = 'light',
  transparent = false,
  onClick = undefined,
  height = 20,
  width = 20,
}: ArrowsButtonsPropsType) => {
  return (
    <Link
      {...(onClick ? { scroll: false } : { legacyBehavior: true })}
      href={href}
      passHref
    >
      {onClick ? (
        <ActionButton
          title={'Next page'}
          onClick={onClick}
          variant={
            transparent
              ? `arrows-buttons-transparent-${mode}`
              : `arrows-buttons-${mode}`
          }
        >
          <Icon
            name="chevron_right"
            mode={transparent ? (mode === 'dark' ? 'light' : 'dark') : mode}
            height={20}
            width={20}
          />
        </ActionButton>
      ) : (
        <TUILink
          variant={
            transparent
              ? `arrows-buttons-transparent-${mode}`
              : `arrows-buttons-${mode}`
          }
        >
          <Icon
            name="chevron_right"
            mode={transparent ? (mode === 'dark' ? 'light' : 'dark') : mode}
            height={height}
            width={width}
          />
        </TUILink>
      )}
    </Link>
  )
}
