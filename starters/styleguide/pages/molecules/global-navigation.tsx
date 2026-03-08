import Head from 'next/head'
import initialData from '@/pages/molecules/global-navigation-data.json'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { sectionFields } from '@/components/puck/section'

// Field data imports.
import { navigationItemFields } from '@idx/puck-connector/config/base/molecules/navigation-item/navigation-item'
import { navigationCollectionFields } from '@idx/puck-connector/config/base/molecules/navigation-collection/navigation-collection'
import { headerSimpleFields } from '@/config/base/molecules/header/header'
import { languageSwitcherFields } from '@idx/puck-connector/config/base/molecules/language-switcher/language-switcher'
import { menuIntroFields } from '@idx/puck-connector/config/base/molecules/menu-intro/menu-intro'
import { menuItemFields } from '@idx/puck-connector/config/base/molecules/menu-item/menu-item'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    NavigationItem: navigationItemFields,
    NavigationCollection: navigationCollectionFields,
    LanguageSwitcher: languageSwitcherFields,
    HeaderSimple: headerSimpleFields,
    MenuIntro: menuIntroFields,
    MenuItem: menuItemFields,
  },
  root: root,
}

export default function GlobalNavigationPage() {
  return (
    <>
      <Head>
        <title>Global Navigation | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
