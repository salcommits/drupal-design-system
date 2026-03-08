import { flattenObj } from '@idx/puck-connector/utils/utils'
import { theme } from '@idx/design-system/theme/theme'
import { Field } from '@measured/puck'

const colors = []

Object.keys(flattenObj(theme.colors, '')).forEach(function (key) {
  colors.push({ label: key.replaceAll('.', ' '), value: key })
})

export const colorField: Field = {
  label: 'Color',
  type: 'select',
  options: colors,
}
