import { NavLink as TUILink, Text } from 'theme-ui'
import Link from 'next/link'

import { ReactNode } from 'react'
import { UrlTargetType } from '@/base/atoms/interactive-typography/interactive-typography'

export const BodyLink = ({
  href,
  children,
  target = '_self',
  mode = 'light',
}: {
  href: string
  children: ReactNode
  target?: UrlTargetType
  mode?: 'dark' | 'light'
}) => {
  return (
    <Text variant={`body-link-${mode}`}>
      <Link href={href} passHref legacyBehavior>
        <TUILink target={target}>{children}</TUILink>
      </Link>
    </Text>
  )
}
