import { ComponentConfig } from '@measured/puck'
import { Copyright } from '@idx/design-system/base/molecules/copyright/copyright'

export const copyrightFields: ComponentConfig = {
  fields: {
    title: {
      label: 'Text',
      type: 'text',
    },
  },
  render: ({ title }) => {
    return <Copyright>{title}</Copyright>
  },
}
