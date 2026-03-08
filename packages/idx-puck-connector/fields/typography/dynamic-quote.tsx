import { useEffect, useState } from 'react'
import {
  Button,
  ButtonGroup,
} from '@idx/puck-connector/components/Button/Button'
import { Field, FieldLabel } from '@measured/puck'
import { DynamicQuoteVariantType } from '@idx/design-system/base/atoms/typography/typography'

/**
 * Defines the structure for a dynamic quote property used in Puck data JSON files.
 * Ensure adherence to this structure when utilizing this field.
 */
export type DynamicQuoteFieldValueProps = {
  /** The current variant for the quote. */
  variant: DynamicQuoteVariantType
  /** The default variant for the quote. */
  defaultValue: DynamicQuoteVariantType
}

const defaultQuoteProps: DynamicQuoteFieldValueProps = {
  variant: 'l',
  defaultValue: 'l',
}

const quoteSizesList = ['l', 'm']
const quoteSizesOptionLabel = quoteSizesList.map((size) => ({
  label: size === 'l' ? 'L' : 'M',
  value: size,
}))

/**
 * Determines if the given value is of the correct type for a dynamic quote field.
 */
function hasAllProps<T>(obj: object, type: T): boolean {
  const keys = Object.keys(type) as (keyof T)[]
  return keys.every((key) => obj.hasOwnProperty(key))
}

export const dynamicQuoteField: Field = {
  type: 'custom',
  label: 'Dynamic Quote',
  render: ({ onChange, value, field }) => {
    // Ensure value has the correct structure.
    if (!hasAllProps(value, defaultQuoteProps)) {
      throw new Error('Invalid value for dynamic quote field.')
    }

    // Manage the selected state for dynamic quote changes
    const [selected, setSelected] = useState({
      variant: value.variant,
      defaultValue: value.defaultValue,
    })

    useEffect(() => {
      onChange(selected)
    }, [onChange, selected])

    // Render the dynamic quote selector
    return (
      <>
        <FieldLabel label={field.label} />
        <ButtonGroup>
          {quoteSizesOptionLabel.map((label, index) => (
            <Button
              key={label.label + index}
              variant={
                selected.variant === label.value ? 'primary' : 'secondary'
              }
              onClick={() => {
                setSelected({
                  variant: label.value,
                  defaultValue: value.defaultValue,
                })
              }}
            >
              {label.label}
            </Button>
          ))}
        </ButtonGroup>
      </>
    )
  },
}
