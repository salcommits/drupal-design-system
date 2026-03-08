import Head from 'next/head'

import initialData from '@/pages/components/global/page-banners-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { fullWidthPageBannerFields } from '@idx/puck-connector/config/components/global/page-banners/full-width-page-banner/full-width-page-banner'
import { simplePageBannerFields } from '@/config/components/global/page-banners/simple-page-banner/simple-page-banner'
import { tallFullWidthBannerFields } from '@idx/puck-connector/config/components/global/page-banners/tall-full-width-banner/tall-full-width-banner'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    FullWidthPageBanner: fullWidthPageBannerFields,
    SimplePageBanner: simplePageBannerFields,
    TallFullWidthBanner: tallFullWidthBannerFields,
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
