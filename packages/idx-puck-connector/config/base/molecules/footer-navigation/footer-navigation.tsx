import { ComponentConfig } from '@measured/puck'
import { urlFields } from '@/fields/url/url'
import { FooterNavigation } from '@idx/design-system/base/molecules/footer-navigation/footer-navigation'

export const footerNavigationFields: ComponentConfig = {
  fields: {
    links: {
      label: 'Links',
      type: 'array',
      getItemSummary: (item) => item.title || 'Link',
      arrayFields: urlFields,
    },
  },
  render: ({ links }) => {
    return <FooterNavigation menuLinks={links} />
  },
}
