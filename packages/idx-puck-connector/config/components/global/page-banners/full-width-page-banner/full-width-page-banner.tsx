import { ComponentConfig } from '@measured/puck'
import { FullWidthPageBanner } from '@idx/design-system/components/global/page-banners/full-width-page-banner/full-width-page-banner'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const fullWidthPageBannerFields: ComponentConfig = {
  fields: {
    image: imageField(),
    imageAlt: {
      type: 'text',
    },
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
    image: '/assets/images/common/placeholder_1312x700.png',
    imageAlt: 'The placeholder image.',
    showBreadcrumbs: true,
    breadcrumbs: [
      { title: 'Breadcrumb 1', href: '#' },
      { title: 'Breadcrumb 2', href: '#' },
      { title: 'Breadcrumb 3', href: '#' },
      { title: 'Breadcrumb 4', href: '#' },
    ],
  },

  render: ({
    title,
    subTitle,
    image,
    imageAlt,
    showBreadcrumbs,
    breadcrumbs,
  }) => {
    return (
      <FullWidthPageBanner
        title={title}
        subTitle={subTitle}
        image={{
          src: image,
          alt: imageAlt,
        }}
        columns={10}
        breadcrumbs={breadcrumbs}
        showBreadcrumbs={showBreadcrumbs}
      />
    )
  },
}
