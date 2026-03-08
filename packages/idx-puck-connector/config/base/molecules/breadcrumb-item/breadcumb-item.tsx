import { BreadcrumbItem } from '@idx/design-system/base/molecules/breadcrumb-item/breadcrumb-item'
import { ComponentConfig } from '@measured/puck'

export const breadcrumbItemFields: ComponentConfig = {
  fields: {
    href: {
      type: 'text',
    },
    title: {
      type: 'text',
    },
  },
  defaultProps: {
    mode: 'light',
  },
  render: ({ href, title, mode }) => {
    return (
      <>
        <BreadcrumbItem href={href} mode={mode} title={title} />
      </>
    )
  },
}
