import { ComponentConfig } from '@measured/puck'
import { SimplePageBanner } from '@idx/design-system/components/global/page-banners/simple-page-banner/simple-page-banner'

export const simplePageBannerFields: ComponentConfig = {
  fields: {
    title: {
      type: 'text',
      label: 'Title',
    },
    subTitle: {
      type: 'text',
      label: 'Sub Title',
    },
    breadcrumbs: {
      type: 'array',
      label: 'Breadcrumbs',
      arrayFields: {
        title: {
          type: 'text',
          label: 'Title',
        },
        href: {
          type: 'text',
          label: 'Link',
        },
      },
    },
    showBreadcrumbs: {
      label: 'Show Breadcrumbs',
      type: 'radio',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false },
      ],
    },
  },
  defaultProps: {
    showBreadcrumbs: true,
    breadcrumbs: [
      { title: 'Breadcrumb 1', href: '#' },
      { title: 'Breadcrumb 2', href: '#' },
      { title: 'Breadcrumb 3', href: '#' },
      { title: 'Breadcrumb 4' },
    ],
  },

  render: ({ title, subTitle, showBreadcrumbs, breadcrumbs }) => {
    return (
      <SimplePageBanner
        title={title}
        subTitle={subTitle}
        breadcrumbs={breadcrumbs}
        showBreadcrumbs={showBreadcrumbs}
      />
    )
  },
}
