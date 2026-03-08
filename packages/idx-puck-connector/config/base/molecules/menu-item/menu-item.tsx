import { ComponentConfig } from '@measured/puck'
import { MenuItem } from '@idx/design-system/base/molecules/menu-item/menu-item'

export const menuItemFields: ComponentConfig = {
  fields: {
    title: {
      label: 'Title',
      type: 'text',
    },
    href: {
      label: 'URL',
      type: 'text',
    },
    isActive: {
      label: 'State',
      type: 'radio',
      options: [
        { label: 'Default', value: false },
        { label: 'Active', value: true },
      ],
    },
    isChild: {
      label: 'Child item',
      type: 'radio',
      options: [
        { label: 'No', value: false },
        { label: 'Yes', value: true },
      ],
    },
    arrow: {
      label: 'Arrow icon',
      type: 'radio',
      options: [
        { label: 'None', value: null },
        { label: 'Down', value: 'down' },
        { label: 'Right', value: 'right' },
      ],
    },
  },
  defaultProps: {
    title: 'Our Products',
    href: '#',
    arrow: null,
    isActive: false,
    isChild: false,
  },
  render: ({ title, href, arrow, isActive, isChild }) => {
    return (
      <MenuItem
        href={href}
        title={title}
        arrow={arrow}
        isActive={isActive}
        isChild={isChild}
      />
    )
  },
}
