import Head from 'next/head'

import initialData from '@/pages/components/global/hero-banners-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { simpleHeroBannerFields } from '@idx/puck-connector/config/components/global/hero-banners/simple-hero-banner/simple-hero-banner'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    SimpleHeroBanner: simpleHeroBannerFields,
  },
  root: root,
}

export default function BannersPage() {
  return (
    <>
      <Head>
        <title>Page Banner Components | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
