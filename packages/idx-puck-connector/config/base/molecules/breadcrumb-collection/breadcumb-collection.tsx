import { BreadcrumbCollection } from '@idx/design-system/base/molecules/breadcrumb-collection/breadcrumb-collection'
import { ComponentConfig } from '@measured/puck'

export const breadcrumbCollectionFields: ComponentConfig = {
  fields: {
    breadcrumbs: {
      label: 'Items',
      type: 'array',
      getItemSummary: (item) => item.title || 'New',
      arrayFields: {
        title: {
          label: 'Label',
          type: 'text',
        },
        href: {
          label: 'Url',
          type: 'text',
        },
      },
    },
  },
  render: ({ mode, breadcrumbs }) => {
    return <BreadcrumbCollection mode={mode} breadcrumbs={breadcrumbs} />
  },
}
