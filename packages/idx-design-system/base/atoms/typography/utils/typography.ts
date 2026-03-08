import { ThemeUIStyleObject } from '@theme-ui/css'
import { createFluidStyleValue } from '@/utils/utils'

export const createTextStyleVariants = (
  textStyles: Record<string, ThemeUIStyleObject>,
) => {
  const textStyleVariants: Record<
    string,
    Record<string, ThemeUIStyleObject>
  > = {}

  for (const group in textStyles) {
    textStyleVariants[group] = {}

    Object.entries(textStyles[group]).forEach((entry) => {
      const [style, currentStyle] = entry

      let output: ThemeUIStyleObject = {
        fontFamily: currentStyle['fontFamily'],
        color: currentStyle['color'],
        fontWeight: currentStyle['weight'],
        fontSize: createFluidStyleValue(
          currentStyle.fontSize.min,
          currentStyle.fontSize.max,
        ),
        lineHeight: createFluidStyleValue(
          currentStyle.lineHeight.min,
          currentStyle.lineHeight.max,
        ),
        display: 'inline-block',
        letterSpacing: currentStyle.letterSpacing
          ? createFluidStyleValue(
              currentStyle.letterSpacing.min,
              currentStyle.letterSpacing.max,
            )
          : null,
        textTransform: currentStyle['textTransform'] ?? undefined,
        textDecoration: currentStyle['textDecoration'] ?? undefined,
        py: currentStyle['py'] ?? undefined,
        px: currentStyle['px'] ?? undefined,
        '&:hover': currentStyle['&:hover'] ?? undefined,
        '&:focus': currentStyle['&:focus'] ?? undefined,
        '&.active': currentStyle['&.active'] ?? undefined,
      }

      // Add a text gradient if it's been defined
      currentStyle['gradient'] !== undefined
        ? (output = {
            ...output,
            ...generateTextGradient(currentStyle['gradient']),
          })
        : ''

      group === 'body' &&
        currentStyle['boldWeight'] !== undefined &&
        (output = {
          ...output,
          bold: {
            ...output,
            fontWeight: currentStyle['boldWeight'],
          },
        })

      group === 'label' &&
        style === 'button' &&
        (output = {
          ...output,
          underline: {
            ...output,
            textDecoration: 'underline',
          },
        })

      textStyleVariants[group][style] = output
    })
  }

  return textStyleVariants
}

export const generateTextGradient = (gradient: string) => {
  return {
    backgroundImage: gradient,
    WebkitBackgroundClip: 'text',
    MozBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    MozTextFillColor: 'transparent',
  }
}
