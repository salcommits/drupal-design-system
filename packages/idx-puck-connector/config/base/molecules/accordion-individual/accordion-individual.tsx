import { AccordionItem } from '@idx/design-system/base/molecules/accordion-individual/accordion-item'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { ComponentConfig } from '@measured/puck'

export const accordionIndividualFields: ComponentConfig = {
  fields: {
    title: {
      type: 'text',
      label: 'Title',
    },
    heading: dynamicHeadingStyleField,
    active: {
      label: 'Active',
      type: 'radio',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false },
      ],
    },
  },
  defaultProps: {
    title: 'Accordion',
    heading: {
      level: 'h6',
      size: 's',
    },
  },
  render: ({ heading, title, mode, active, children }) => {
    return (
      <AccordionItem
        active={active}
        title={title}
        heading={heading}
        mode={mode}
      >
        {children}
      </AccordionItem>
    )
  },
}
