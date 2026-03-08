import { ReactNode } from 'react'
import { Box, ThemeUIStyleObject } from 'theme-ui'

export const PreviewBox = ({
  styles,
  padding = false,
  children,
}: {
  styles?: ThemeUIStyleObject
  padding?: boolean
  children: ReactNode
}) => {
  return (
    <Box
      sx={{
        mt: '24px',
        py: padding ? '32px' : '',
        px: padding ? '24px' : '',
        minheight: padding && '130px',
        ...styles,
      }}
    >
      {children}
    </Box>
  )
}
