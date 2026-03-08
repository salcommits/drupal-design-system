import { ReactNode } from 'react'
import { Box, Container, ThemeUIStyleObject } from 'theme-ui'

export const Div = ({
  styles,
  children,
  variant,
  className = '',
  container = false,
}: {
  styles?: ThemeUIStyleObject
  children?: ReactNode
  variant?: string
  className?: string
  container?: boolean
}) => {
  const div = (
    <Box
      sx={styles}
      variant={variant}
      className={`div${className && ` ${className}`}`}
    >
      {children}
    </Box>
  )
  return container ? <Container>{div}</Container> : div
}
