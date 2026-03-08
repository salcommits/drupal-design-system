import { ComponentConfig } from '@measured/puck'
import { TabsItem } from '@idx/design-system/base/molecules/tabs-item/tabs-item'
import { dynamicHeadingStyleField } from '@/fields/typography/dynamic-heading'

export const tabsItemFields: ComponentConfig = {
  fields: {
    title: {
      label: 'Title',
      type: 'text',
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
    heading: {
      level: 'h6',
      size: 's',
    },
  },
  render: ({ mode, title, active, heading }) => {
    return (
      <TabsItem mode={mode} active={active} heading={heading}>
        {title}
      </TabsItem>
    )
  },
}
