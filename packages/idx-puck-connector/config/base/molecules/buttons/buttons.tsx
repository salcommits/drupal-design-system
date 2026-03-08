import { ComponentConfig } from '@measured/puck'
import {
  Button,
  buttonsVariants,
} from '@idx/design-system/base/molecules/buttons/buttons'
import { defaultIcons } from '@idx/design-system/base/atoms/icons/icons'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'

export const buttonsFields: ComponentConfig = {
  fields: {
    buttons: {
      label: 'Buttons',
      type: 'array',
      getItemSummary: (item) => item.label || 'Button',
      arrayFields: {
        label: {
          type: 'text',
        },
        variant: {
          type: 'select',
          options: buttonsVariants
            .filter((variant) => !variant.includes('-dark'))
            .map((variant) => {
              return { label: variant, value: variant }
            }),
        },
        iconLeft: {
          label: 'Left icon',
          type: 'select',
          options: [
            { label: 'None', value: undefined },
            ...defaultIcons.map((icon) => {
              return { label: icon, value: icon }
            }),
          ],
        },
        iconRight: {
          label: 'Right icon',
          type: 'select',
          options: [
            { label: 'None', value: undefined },
            ...defaultIcons.map((icon) => {
              return { label: icon, value: icon }
            }),
          ],
        },
      },
    },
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

function buttonsRender(buttons, mode = 'light') {
  return buttons.map((button) => {
    const colorModeVariant =
      mode === 'dark' ? `${button.variant}-${mode}` : button.variant
    return (
      <Button
        variant={colorModeVariant}
        iconLeft={button.iconLeft}
        iconRight={button.iconRight}
      >
        {button.label}
      </Button>
    )
  })
}
