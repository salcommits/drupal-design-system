import { transparentize } from 'polished'
import { Theme } from 'theme-ui'

export interface tintPropsType {
  label: string
  hex: string
  mode: 'lighten' | 'darken'
}

export interface tintObjectType {
  [key: string]: {
    [key: string]: string | ((t: Theme) => string)
  }
}

export type ColorModesType = 'light' | 'dark'

export const generateColourTints = (colors: tintPropsType[]) => {
  const tintPercentages = [0.05, 0.1, 0.25, 0.5, 0.75]
  const tints: tintObjectType = {}
  colors.forEach((color) => {
    const labelIndex = color.label
    tints[labelIndex] = {}
    tintPercentages.forEach((percent) => {
      tints[labelIndex][`${percent.toFixed(2).toString().replace('0.', '')}`] =
        transparentize(1 - percent, color.hex)
    })
  })
  return tints
}

export const generateGradient = (gradient: string) => {
  if (gradient === undefined || !gradient.startsWith('linear-gradient')) {
    throw new Error('This must be a gradient')
  }
  return {
    backgroundImage: gradient,
  }
}
