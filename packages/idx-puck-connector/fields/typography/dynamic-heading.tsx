import {
  DynamicTextSizeType,
  DynamicTitleHeadingType,
} from '@idx/design-system/base/atoms/typography/typography'
import { Field } from '@measured/puck'

// Let map those values to defined types to avoid typos.
const sizes: DynamicTextSizeType[] = ['l', 'm', 's']
const levels: DynamicTitleHeadingType[] = ['h2', 'h3', 'h4', 'h5', 'h6']

export const dynamicHeadingStyleField: Field = {
  type: 'object',
  label: 'Dynamic Heading Style',
  objectFields: {
    size: {
      type: 'radio',
      label: 'Size',
      options: sizes.map((size) => ({
        label: size.toUpperCase(),
        value: size,
      })),
    },
    level: {
      type: 'select',
      label: 'Level',
      options: levels.map((heading) => ({
        label: heading.toUpperCase(),
        value: heading,
      })),
    },
  },
}
