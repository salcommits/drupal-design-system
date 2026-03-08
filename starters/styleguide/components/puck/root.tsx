import { SectionTitle } from '@/components/section/section-title'
import { BodyM } from '@idx/design-system/base/atoms/typography/typography'
import { ComponentConfig } from '@measured/puck'

export const root: ComponentConfig = {
  fields: {
    title: {
      type: 'custom',
      render: () => (
        <BodyM>Please select a component to modify the field options</BodyM>
      ),
    },
  },
  render: ({ children, title, link }) => (
    <>
      {title && link && <SectionTitle title={title} figmaLink={link} />}
      {children}
    </>
  ),
}
