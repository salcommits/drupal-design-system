import { createFluidStyleValue } from '@/utils/utils'

const spacingValues = {
  large1: ['48px', '96px'],
  large2: ['40px', '88px'],
  large3: ['36px', '80px'],
  large4: ['32px', '72px'],
  medium1: ['28px', '64px'],
  medium2: ['20px', '56px'],
  medium3: ['16px', '48px'],
  medium4: ['16px', '40px'],
  small1: ['12px', '32px'],
  small2: ['16px', '24px'],
  small3: ['12px', '16px'],
  small4: ['8px', '12px'],
  xsmall1: ['8px', '8px'],
  xsmall2: ['4px', '4px'],
}

type SpacingType = {
  [key: string]: string
}

const generateSpacing = (): SpacingType => {
  const spacing: SpacingType = {}
  Object.entries(spacingValues).forEach((entry) => {
    const [label, values] = entry
    spacing[label] = createFluidStyleValue(values[0], values[1])
  })
  return spacing
}

export const spacing = generateSpacing()
