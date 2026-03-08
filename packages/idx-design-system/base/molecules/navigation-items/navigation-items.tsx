import { NavLink as TUILink } from 'theme-ui'
import Link from 'next/link'

import { ReactNode } from 'react'
import { isActiveLinkClass } from '@/utils/utils'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { UrlTargetType } from '@/base/atoms/interactive-typography/interactive-typography'

export const NavigationItem = ({
  mode = 'light',
  href = '#',
  children,
  target = '_self',
  size = 'l',
}: {
  mode?: ColorModesType
  href?: string
  children: ReactNode
  target?: UrlTargetType
  size?: 'l' | 'm' | 's'
}) => {
  return (
    <Link href={href} passHref legacyBehavior>
      <TUILink
        variant={`nav.${size}.${mode}`}
        className={isActiveLinkClass(href)}
        target={target}
      >
        {children}
      </TUILink>
    </Link>
  )
}
