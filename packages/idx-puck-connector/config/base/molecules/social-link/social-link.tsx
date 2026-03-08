import { ComponentConfig, Field } from '@measured/puck'
import { SocialLink } from '@idx/design-system/base/molecules/social-link/social-link'
import { defaultIcons } from '@idx/design-system/base/atoms/icons/icons'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'

export const socialLinksPuckField: Field = {
  type: 'array',
  label: 'Links',
  getItemSummary: (item) => item.icon || 'Link',
  arrayFields: {
    icon: {
      label: 'Icon',
      type: 'select',
      // Retrieve only brand icons from the defaultIcons array.
      options: defaultIcons
        .filter((icon) => icon.includes('brand'))
        .map((icon) => ({
          label: icon.replace('brand_', ''),
          value: icon,
        })),
    },
    url: {
      label: 'Url',
      type: 'text',
    },
  },
  defaultItemProps: {
    url: '#',
    icon: 'brand_facebook',
  },
}

export const socialLinkFields: ComponentConfig = {
  fields: {
    links: socialLinksPuckField,
  },
  render: ({ links }) => {
    return (
      <Flex
        styles={{
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 'small3',
        }}
      >
        {links.map((link, index) => (
          <SocialLink key={index} url={link.url} icon={link.icon} />
        ))}
      </Flex>
    )
  },
}
