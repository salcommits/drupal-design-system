import { ReactNode } from 'react'
import { Flex } from 'theme-ui'
import { ThemeUIStyleObject } from '@theme-ui/css'

export const NavigationCollection = ({
  children,
  styles = {},
  className,
}: {
  children: ReactNode
  styles?: ThemeUIStyleObject
  className?: string
}) => {
  return (
    <Flex sx={styles} variant={'navigation-collection'} className={className}>
      {children}
    </Flex>
  )
}
