import { ComponentConfig } from '@measured/puck'
import {
  ArrowButtonLeft,
  ArrowButtonRight,
} from '@idx/design-system/base/molecules/arrows-buttons/arrows-buttons'

export const arrowButtonsFields: ComponentConfig = {
  fields: {
    transparent: {
      label: 'Transparent',
      type: 'radio',
      options: [
        { label: 'Yes', value: true },
        { label: 'no', value: false },
      ],
    },
  },
  render: ({ mode, transparent }) => {
    return (
      <>
        <ArrowButtonLeft mode={mode} transparent={transparent} />{' '}
        <ArrowButtonRight mode={mode} transparent={transparent} />
      </>
    )
  },
}
