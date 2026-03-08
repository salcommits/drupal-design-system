import { Box } from 'theme-ui'
import { Label } from '@idx/design-system/base/atoms/typography/typography'

export const ColorSwatch = ({ color, text }) => {
  return (
    <Box
      sx={{
        borderRadius: 'small',
        height: '210px',
        width: '200px',
        position: 'relative',
        border: '1px solid',
        borderColor: 'base.3',
        bg: color,
        boxShadow: 'medium',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          bottom: '0px',
          height: '60px',
          bg: 'base.5',
          zIndex: '100',
          width: '100%',
          p: '20px',
          span: {
            textTransform: 'capitalize',
          },
        }}
      >
        <Label>{text}</Label>
      </Box>
    </Box>
  )
}
export const GradientSwatch = ({ gradient, text, background }) => {
  const backgroundColor = background === 'light' ? 'base.5' : 'base.1'
  return (
    <Box
      sx={{
        borderRadius: 'small',
        height: '210px',
        width: '200px',
        position: 'relative',
        border: '1px solid',
        borderColor: 'base.3',
        backgroundImage: gradient,
        boxShadow: 'medium',
        overflow: 'hidden',
        backgroundColor,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          bottom: '0px',
          height: '60px',
          bg: 'base.5',
          zIndex: '100',
          width: '100%',
          p: '20px',
          span: {
            textTransform: 'capitalize',
          },
        }}
      >
        <Label>{text}</Label>
      </Box>
    </Box>
  )
}
export const ShadowSwatch = ({ shadow }) => {
  return (
    <Box
      sx={{
        bottom: '0px',
        height: '160px',
        bg: 'base.5',
        width: '170px',
        p: '20px',
        border: '1px solid',
        borderColor: 'base.3',
        borderRadius: 'small',
        boxShadow: shadow,
        alignContent: 'center',
        textAlign: 'center',
        display: 'grid',
      }}
    >
      <Label>{shadow}</Label>
    </Box>
  )
}
export const RadiusSwatch = ({ radius, label }) => {
  return (
    <Box
      sx={{
        bottom: '0px',
        height: '160px',
        bg: 'base.5',
        width: '170px',
        p: '20px',
        border: '1px solid',
        borderColor: 'base.3',
        borderRadius: radius,
        boxShadow: 'medium',
        alignContent: 'center',
        textAlign: 'center',
        display: 'grid',
      }}
    >
      <Label>{label}</Label>
    </Box>
  )
}
