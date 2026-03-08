import { Box, ThemeUICSSObject, ThemeUIStyleObject } from 'theme-ui'
import { ReactNode } from 'react'
import { useResponsiveValue } from '@theme-ui/match-media'

interface ColumnPropsType {
  styles?: ThemeUIStyleObject
  width?: number[]
  offset?: number[]
  children?: ReactNode
}

export const Column = ({
  styles = {},
  width = [12, 12, 12],
  offset = [0, 0, 0],
  children,
}: ColumnPropsType) => {
  const widths: ThemeUICSSObject = {
    gridColumn: width.map((width) => `span ${width}`),
  }

  const offsetValues = offset.map((value) => (value === 0 ? false : value))

  const offsetBreakpoints = useResponsiveValue(offsetValues)

  return (
    <>
      {offsetBreakpoints && (
        <Box
          sx={{
            gridColumn: `span ${offsetBreakpoints}`,
          }}
          className={'column offset'}
        />
      )}
      <Box
        sx={{
          ...widths,
          ...styles,
        }}
        className={'column'}
      >
        {children}
      </Box>
    </>
  )
}
