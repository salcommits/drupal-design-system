import { Box } from 'theme-ui'
import { Label } from '@idx/design-system/base/atoms/typography/typography'
import { useResponsiveValue } from '@theme-ui/match-media'

export function ResponsiveSizeIndicator() {
  const breakpoint = useResponsiveValue(
    ['Mobile', 'Tablet', 'Desktop', 'Desktop XL'],
    {
      defaultIndex: 1,
    },
  )
  return (
    <Box
      sx={{
        position: 'fixed',
        bg: 'base.5',
        top: '0',
        right: '0',
        p: 'small3',
        borderBottomLeftRadius: 'small',
        border: '1px solid',
        borderColor: 'base.3',
        borderTop: 'none',
        borderRight: 'none',
        boxShadow: 'large',
        zIndex: 6,
      }}
    >
      <Label>{breakpoint}</Label>
    </Box>
  )
}
