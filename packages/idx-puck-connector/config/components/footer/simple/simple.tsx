import { ComponentConfig } from '@measured/puck'
import { FooterSimple } from '@idx/design-system/components/footers/simple/simple'
import { urlFields } from '@/fields/url/url'
import { socialLinksPuckField } from '@/config/base/molecules/social-link/social-link'

export const footerSimpleFields: ComponentConfig = {
  fields: {
    copyright: {
      label: 'Copyright',
      type: 'text',
    },
    links: {
      type: 'array',
      label: 'Links',
      getItemSummary: (item) => item.title || 'Link',
      arrayFields: urlFields,
    },
    socialLinks: {
      ...socialLinksPuckField,
      label: 'Social links',
    },
  },
  render: ({ copyright, links, socialLinks }) => {
    return (
      <FooterSimple
        copyright={copyright}
        socialLinks={socialLinks}
        menuLinks={links}
      />
    )
  },
}
