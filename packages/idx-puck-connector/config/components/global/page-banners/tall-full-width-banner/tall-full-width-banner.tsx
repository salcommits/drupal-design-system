import { ComponentConfig } from '@measured/puck'
import { TallFullWidthBanner } from '@idx/design-system/components/global/page-banners/tall-full-width-banner/tall-full-width-banner'

export const tallFullWidthBannerFields: ComponentConfig = {
  fields: {
    imageSrc: {
      label: 'Background image',
      type: 'text',
    },
    imageAlt: {
      label: 'Background image alt text',
      type: 'text',
    },
    breadcrumbs: {
      label: 'Breadcrumbs',
      type: 'array',
      getItemSummary: (item) => item.title || 'Breadcrumb',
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
    title: {
      label: 'Title',
      type: 'text',
    },
    description: {
      label: 'Description',
      type: 'text',
    },
    height: {
      label: 'Height',
      type: 'text',
    },
    heightType: {
      label: 'Height type',
      type: 'radio',
      options: [
        { label: 'px', value: 'px' },
        { label: '%', value: 'vh' },
      ],
    },
    align: {
      label: 'Alignment',
      type: 'radio',
      options: [
        { label: 'Center', value: 'center' },
        { label: 'Left', value: 'left' },
      ],
    },
  },
  defaultProps: {
    imageSrc: '',
    imageAlt: '',
    breadcrumbs: [],
    links: [],
    header: 'Tall full-width page banner',
    description: 'Image or video background',
    align: 'center',
    height: '800',
    heightType: 'px',
  },
  render: ({
    imageSrc,
    imageAlt,
    breadcrumbs,
    title,
    description,
    height,
    heightType,
    align,
    links,
  }) => {
    const heightValue = `${height}${heightType}`
    return (
      <TallFullWidthBanner
        image={{
          src: imageSrc,
          alt: imageAlt,
        }}
        breadcrumbs={breadcrumbs}
        title={title}
        description={description}
        align={align}
        height={heightValue}
        menuLinks={links}
      />
    )
  },
}
