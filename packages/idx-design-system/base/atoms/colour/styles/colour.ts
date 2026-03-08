import { tintPropsType } from '@/base/atoms/colour/utils/colour'

type RGB = `rgb(${number}, ${number}, ${number})`
type RGBA = `rgba(${number}, ${number}, ${number}, ${number})`
type HEX = `#${string}`
type Color = RGB | RGBA | HEX
export type ColorPaletteType = { [key: number | string]: Color }
export const primary: ColorPaletteType = {
  1: '#C20E2F',
  2: '#8A031C',
  3: '#7FB1FB',
  4: '#438BF5',
  5: '#0D4BA9',
}

export const secondary: ColorPaletteType = {
  1: '#EA3556',
  2: '#61D2D6',
  3: '#ED146F',
  4: '#EDDE45',
  5: '#9BF0E9',
}

export const base: ColorPaletteType = {
  1: '#000',
  2: '#757575',
  3: '#DADADA',
  4: '#F4F4F4',
  5: '#FFFFFF',
}

export const feedback: ColorPaletteType = {
  error: '#D91010',
  success: '#3ACD07',
}

export const gradients = {
  1: `linear-gradient(180deg, rgb(151, 71, 255) 0%, rgb(0, 255, 234) 100%)`,
  2: `linear-gradient(180deg, rgb(240.28, 255, 71) 0%, rgb(0, 255, 234) 100%)`,
  3: `linear-gradient(180deg, rgb(151, 71, 255) 0%, rgb(255, 0, 198.9) 100%)`,
  4: `linear-gradient(
    180deg,
    rgb(119.99, 81.92, 228.33) 0%,
    rgb(0, 120.45, 231.63) 55.21%,
    rgb(40.17, 175.52, 159.28) 100%
    )`,
  5: `linear-gradient(90deg, #FF8947 0%, #ADFF00 100%)`,
}

export const gradientOverlayLight = {
  bottom: `linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.50) 100%)`,
  top: `linear-gradient(180deg, rgba(255, 255, 255, 0.50) 0%, rgba(255, 255, 255, 0) 100%)`,
  'left to right': `linear-gradient(90deg, rgba(255, 255, 255, 0.50) 0%, rgba(255, 255, 255, 0) 100%)`,
  'right to left': `linear-gradient(270deg, rgba(255, 255, 255, 0.50) 0%, rgba(255, 255, 255, 0) 100%)`,
}

export const gradientOverlayDark = {
  bottom: `linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.50) 100%)`,
  top: `linear-gradient(180deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0) 100%)`,
  'left to right': `linear-gradient(90deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0) 100%)`,
  'right to left': `linear-gradient(270deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0) 100%)`,
}

export const tints: tintPropsType[] = [
  { label: 'dark', hex: base[1], mode: 'lighten' },
  {
    label: 'light',
    hex: base[5],
    mode: 'darken',
  },
]
