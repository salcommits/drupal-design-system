import { ComponentConfig } from '@measured/puck'
import { SimpleHeroBanner } from '@idx/design-system/components/global/hero-banners/simple-hero-banner/simple-hero-banner'
import { buttonsField, buttonsRender } from '@/fields/buttons/buttons'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const simpleHeroBannerFields: ComponentConfig = {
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
    buttons: buttonsField(),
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
      type: 'select',
      label: 'Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
      ],
    },
  },
  defaultProps: {
    image: '/assets/images/common/placeholder_1600x480.png',
    imageAlt: 'The placeholder image.',
    align: 'left',
    height: '800',
    heightType: 'px',
  },
  render: ({
    title,
    subTitle,
    image,
    imageAlt,
    align,
    buttons,
    height,
    heightType,
    links,
  }) => {
    const heightValue = `${height}${heightType}`
    return (
      <SimpleHeroBanner
        menuLinks={links}
        title={title}
        subTitle={subTitle}
        buttons={buttonsRender(buttons, 'dark')}
        image={{
          src: image,
          alt: imageAlt,
        }}
        height={heightValue}
        columns={10}
        align={align}
      />
    )
  },
}
