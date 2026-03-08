import { ComponentConfig } from '@measured/puck'
import { buttonsField, buttonsRender } from '@/fields/buttons/buttons'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'

export const standardButtonOptionsFields: ComponentConfig = {
  fields: {
    buttons: buttonsField(),
  },
  defaultProps: {
    mode: 'light',
  },
  render: ({ buttons, mode }) => {
    return (
      <Flex styles={{ flexWrap: 'wrap' }}>{buttonsRender(buttons, mode)}</Flex>
    )
  },
}
