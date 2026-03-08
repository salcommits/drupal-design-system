import { defaultPictograms } from '@idx/design-system/base/atoms/pictograms/pictograms'
import { Field } from '@measured/puck'

const pictogramOptions = defaultPictograms.map((pictogram) => {
  return { label: pictogram, value: pictogram }
})

export const pictogramField: Field = {
  type: 'select',
  options: [{ label: 'None', value: '' }, ...pictogramOptions],
}
