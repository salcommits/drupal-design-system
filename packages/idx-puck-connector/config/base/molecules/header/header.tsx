import { ComponentConfig } from '@measured/puck'
import { HeaderSimple } from '@idx/design-system/base/molecules/header/header'

export const headerSimpleFields: ComponentConfig = {
  fields: {
    search: {
      label: 'Search',
      type: 'radio',
      options: [
        { label: 'With search', value: true },
        { label: 'Without search', value: false },
      ],
    },
    position: {
      label: 'Links position',
      type: 'radio',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    links: {
      type: 'array',
      label: 'Links',
      getItemSummary: (item) => item.title || 'Link',
      arrayFields: {
        title: {
          label: 'Title',
          type: 'text',
        },
        url: {
          label: 'Url',
          type: 'text',
        },
        target: {
          label: 'Target',
          type: 'radio',
          options: [
            { label: 'New window', value: '_blank' },
            { label: 'Same window', value: '_self' },
          ],
        },
        children: {
          label: 'Second level',
          getItemSummary: (item) => item.title || 'Link',
          type: 'array',
          arrayFields: {
            title: {
              label: 'Title',
              type: 'text',
            },
            url: {
              label: 'Url',
              type: 'text',
            },
          },
        },
      },
    },
  },
  defaultProps: {
    overlay: true,
    search: true,
    position: 'left',
  },
  render: ({ overlay, links, search, position }) => {
    return (
      <HeaderSimple
        overlay={overlay}
        search={search}
        menuLinks={links}
        position={position}
        transitions={false}
        searchFetchFunction={() =>
          new Promise((resolve) =>
            resolve({
              pages: [
                { title: 'Sustainability & ESG', url: '#' },
                { title: 'Our Sustainability Pillars ', url: '#' },
              ],
              search: [
                { title: 'Sustainability', url: '#' },
                { title: 'Sustainable Development', url: '#' },
                { title: 'Sustainable Future', url: '#' },
              ],
            }),
          )
        }
      />
    )
  },
}
