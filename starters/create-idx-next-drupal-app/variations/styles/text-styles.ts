import deepmerge from 'deepmerge'

import { typography } from '@/base/atoms/typography/styles/typography'
import { createTextStyleVariants as createTextStyleVariantsBase } from '@/base/atoms/typography/utils/typography'

export const textStyles = deepmerge(typography, {
  heading: {
    h1: {
      color: 'background',
    },
    h6: {
      fontSize: {
        min: '12px',
        max: '18px',
      },
    },
  },
})

export const createTextStyleVariants = (textStyles) => {
  return createTextStyleVariantsBase(textStyles)
}
