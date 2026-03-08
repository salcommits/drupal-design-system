import { ComponentConfig } from '@measured/puck'
import { NavigationCollection } from '@idx/design-system/base/molecules/navigation-collection/navigation-collection'
import { NavigationItem } from '@idx/design-system/base/molecules/navigation-items/navigation-items'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { urlFields } from '@/fields/url/url'

export const navigationCollectionFields: ComponentConfig = {
  fields: {
    links: {
      label: 'Links',
      type: 'array',
      getItemSummary: (item) => item.title || 'Link',
      arrayFields: urlFields,
    },
  },
  render: ({ mode, links }) => {
    return (
      <NavigationCollection
        styles={{ justifyContent: 'flex-end' }}
        className={'level-1'}
      >
        {links.map((link, count) => {
          return (
            <Div key={`menu-level-1-${count}`}>
              <NavigationItem href={link.url} mode={mode} target={link.target}>
                {link.title}
              </NavigationItem>
            </Div>
          )
        })}
      </NavigationCollection>
    )
  },
}
