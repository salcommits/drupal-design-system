import { ComponentConfig } from '@measured/puck'
import { NavigationItem } from '@idx/design-system/base/molecules/navigation-items/navigation-items'
import { urlFields } from '@/fields/url/url'

export const navigationItemFields: ComponentConfig = {
  fields: {
    active: {
      label: 'Active',
      type: 'radio',
      options: [
        { label: 'Yes', value: 'yes' },
        { label: 'No', value: 'no' },
      ],
    },
    ...urlFields,
  },
  resolveData: (props) => {
    if (props.props.active == 'yes') {
      props.props.url = '/molecules'
      return { props, readOnly: { url: true } }
    }
    if (props.props.active == 'no') {
      props.props.url = '#'
      return { props, readOnly: { url: false } }
    }

    return { props, readOnly: { url: false } }
  },
  render: ({ mode, title, target, url }) => {
    return (
      <NavigationItem href={url} mode={mode} target={target}>
        {title}
      </NavigationItem>
    )
  },
}
