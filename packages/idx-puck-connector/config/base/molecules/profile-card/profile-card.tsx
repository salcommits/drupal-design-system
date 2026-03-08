import { ComponentConfig } from '@measured/puck'
import { ProfileCard } from '@idx/design-system/base/molecules/profile-card/profile-card'
import { dynamicHeadingStyleField } from '@/fields/typography/dynamic-heading'
import { buttonsVariants } from '@idx/design-system/base/molecules/buttons/buttons'
import { defaultIcons } from '@idx/design-system/base/atoms/icons/icons'

export const profileCardFields: ComponentConfig = {
  fields: {
    name: {
      type: 'text',
      label: 'Name',
    },
    nameHeading: {
      ...dynamicHeadingStyleField,
      label: 'Name Heading',
    },
    title: {
      label: 'Title',
      type: 'text',
    },
    image: {
      type: 'text',
    },
    imageAlt: {
      type: 'text',
    },
    button: {
      type: 'object',
      objectFields: {
        variant: {
          type: 'select',
          options: buttonsVariants
            .filter((variant) => !variant.includes('-dark'))
            .map((variant) => {
              return { label: variant, value: variant }
            }),
        },
        iconLeft: {
          label: 'Left icon',
          type: 'select',
          options: [
            { label: 'None', value: undefined },
            ...defaultIcons.map((icon) => {
              return { label: icon, value: icon }
            }),
          ],
        },
        iconRight: {
          label: 'Right icon',
          type: 'select',
          options: [
            { label: 'None', value: undefined },
            ...defaultIcons.map((icon) => {
              return { label: icon, value: icon }
            }),
          ],
        },
        label: {
          type: 'text',
          label: 'Label',
        },
      },
    },
  },
  render: ({ name, nameHeading, title, image, imageAlt, button }) => {
    return (
      <ProfileCard
        name={{
          title: name,
          heading: nameHeading,
        }}
        title={title}
        image={{
          src: image,
          alt: imageAlt,
        }}
        button={button}
      />
    )
  },
}
