import { usePathname } from 'next/navigation'

export function isRelative(url: string) {
  return !new RegExp('^(?:[a-z]+:)?//', 'i').test(url)
}

export function isActiveLinkClass(url: string) {
  const pathname = usePathname()

  return pathname == url ? 'active' : ''
}

export const createFluidStyleValue = (
  minValue: string,
  maxValue: string,
  minScreenWidth = 768,
  maxScreenWidth = 1600,
) => {
  const numberMinValue = Number(minValue.replace('px', ''))
  const numberMaxValue = Number(maxValue.replace('px', ''))
  const valuePercentage =
    (numberMaxValue - numberMinValue) / (maxScreenWidth - minScreenWidth)
  return `clamp(${numberMinValue}px, calc(${numberMinValue}px + calc(${valuePercentage} * (100vw - ${minScreenWidth}px))), ${numberMaxValue}px)`
}

export const extractNumbersArrayFromFluidStyles = (style: string) => {
  const regex = /(\d+(\.\d+)?)px/g
  const matches = style.match(regex)
  if (matches !== null) {
    const numbers = matches.map((match) => parseFloat(match))
    return [numbers[0], numbers[numbers.length - 1]]
  }
}
