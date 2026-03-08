import * as buttonsMaps from '@idx/design-system/base/molecules/buttons/buttons'
import { Field, Fields } from '@measured/puck'

export const buttonFields = (type = 'standardButtons') => {
  const selectedButtons = buttonsMaps[type]

  const buttonOptions: Fields = {
    label: {
      label: 'Button label',
      type: 'text',
    },
    variant: {
      label: 'Button variant',
      type: 'select',
      options: [
        {
          label: 'Primary',
          value: 'primary',
        },
        {
          label: 'Secondary',
          value: 'secondary',
        },
        {
          label: 'Tertiary',
          value: 'tertiary',
        },
        {
          label: 'Text link',
          value: 'text-link',
        },
      ],
    },
    button: {
      label: 'Button type',
      type: 'select',
      options: Object.keys(selectedButtons).map((key) => ({
        label: selectedButtons[key].label,
        value: key,
      })),
    },
  }
  return buttonOptions
}

export const buttonsField = (
  type = 'standardButtons',
  variant = 'primary',
  selected = 'SimpleLinkButton',
) => {
  const buttonOptions: Field = {
    label: 'Buttons',
    type: 'array',
    getItemSummary: (item) => item.label || 'Button',
    arrayFields: buttonFields(type),
    defaultItemProps: {
      variant: variant,
      button: selected,
    },
  }
  return buttonOptions
}

export function buttonsRender(
  buttons,
  mode = 'light',
  type = 'standardButtons',
) {
  const selectedButtons = buttonsMaps[type]

  return buttons.map((button, index) => {
    if (!button.hasOwnProperty('button') || !button.button) {
      return null
    }

    if (!selectedButtons[button.button]) {
      return null
    }

    const variant =
      mode === 'dark' ? `${button.variant}-${mode}` : button.variant
    const Button = selectedButtons[button.button].component
    return (
      <Button variant={variant} key={`${button.label}-${index}`}>
        {button.label}
      </Button>
    )
  })
}
