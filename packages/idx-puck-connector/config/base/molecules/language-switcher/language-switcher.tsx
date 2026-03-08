import { ComponentConfig } from '@measured/puck'
import { LanguageSwitcher } from '@idx/design-system/base/molecules/language-switcher/language-switcher'

export const languageSwitcherFields: ComponentConfig = {
  fields: {
    languages: {
      label: 'Languages',
      type: 'array',
      getItemSummary: (item) => item.label || 'Language',
      arrayFields: {
        label: {
          label: 'Language',
          type: 'text',
        },
        code: {
          label: 'Langcode',
          type: 'text',
        },
      },
    },
  },
  render: ({ mode, languages }) => {
    return <LanguageSwitcher languages={languages} mode={mode} />
  },
}
