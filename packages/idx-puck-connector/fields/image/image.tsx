import { Field } from '@measured/puck'
import { defaultImage } from '@idx/design-system/base/atoms/image/Image'

export const imageField = () => {
  const option: Field = {
    type: 'select',
    label: 'Image',
    options: [
      { label: 'None', value: '' },
      ...defaultImage.map((name) => {
        return {
          label: name.substring(0, name.lastIndexOf('.')).replaceAll('_', ' '),
          value: '/assets/images/common/' + name,
        }
      }),
    ],
  }
  return option
}
