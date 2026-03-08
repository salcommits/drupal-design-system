import { ComponentConfig } from '@measured/puck'
import { urlFields } from '@/fields/url/url'
import { FooterNavigationItem } from '@idx/design-system/base/molecules/footer-navigation-items/footer-navigation-items'

export const footerNavigationItemFields: ComponentConfig = {
  fields: {
    active: {
      label: 'Active',
      type: 'radio',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false },
      ],
    },
    ...urlFields,
  },
  resolveData: (props) => {
    if (props.props.active) {
      props.props.url = '/molecules'
      return { props, readOnly: { url: true } }
    }
    if (!props.props.active) {
      props.props.url = '#'
      return { props, readOnly: { url: false } }
    }

    return { props, readOnly: { url: false } }
  },
  render: ({ title, target, url }) => {
    return (
      <FooterNavigationItem href={url} target={target}>
        {title}
      </FooterNavigationItem>
    )
  },
}
