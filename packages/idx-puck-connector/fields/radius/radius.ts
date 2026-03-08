import { theme } from '@idx/design-system/theme/theme'
import { Field } from '@measured/puck'

const radii = []

for (const [key] of Object.entries(theme.radii)) {
  radii.push({ label: key.replaceAll('.', ' '), value: key })
}

export const radiusField: Field = {
  label: 'Border radius',
  type: 'select',
  options: radii,
}
