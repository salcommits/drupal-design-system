import { ComponentConfig } from '@measured/puck'
import { CategoryTag } from '@idx/design-system/base/molecules/category-tags/category-tags'
import { urlFields } from '@/fields/url/url'

export const categoryTagsFields: ComponentConfig = {
  fields: urlFields,
  render: ({ mode, title, url, target }) => {
    return (
      <CategoryTag href={url} mode={mode} target={target}>
        {title}
      </CategoryTag>
    )
  },
}
