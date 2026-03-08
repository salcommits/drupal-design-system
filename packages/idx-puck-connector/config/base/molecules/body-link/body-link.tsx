import { ComponentConfig } from '@measured/puck'
import { urlFields } from '@/fields/url/url'
import { BodyLink } from '@idx/design-system/base/molecules/body-link/body-link'

export const bodyLinkFields: ComponentConfig = {
  fields: {
    ...urlFields,
  },
  render: ({ title, target, url, mode }) => {
    return (
      <BodyLink href={url} target={target} mode={mode}>
        {title}
      </BodyLink>
    )
  },
}
