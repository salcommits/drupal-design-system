import { NavLink as TUILink } from 'theme-ui'
import Link from 'next/link'

import { ReactNode } from 'react'
import { isActiveLinkClass } from '@/utils/utils'
import { UrlTargetType } from '@/base/atoms/interactive-typography/interactive-typography'

export const FooterNavigationItem = ({
  href = '#',
  children,
  target = '_self',
}: {
  href?: string
  children: ReactNode
  target?: UrlTargetType
}) => {
  return (
    <Link href={href} passHref legacyBehavior>
      <TUILink
        variant={`body.xs`}
        className={isActiveLinkClass(href)}
        target={target}
        sx={{
          color: 'base.2',
          '&:hover': {
            color: 'base.3',
          },
        }}
      >
        {children}
      </TUILink>
    </Link>
  )
}
