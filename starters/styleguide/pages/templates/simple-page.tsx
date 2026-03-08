import { Config } from '@measured/puck'
import Head from 'next/head'
import initialData from '@/pages/templates/simple-page-data.json'

import { root } from '@/components/puck/root'
import { Preview } from '@/components/puck/preview'

// Main section fields
import { sectionFields } from '@/components/puck/component-section'

// Import the fields for the components you want to use
import { simplePageBannerFields } from '@/config/components/global/page-banners/simple-page-banner/simple-page-banner'
import { fullWidthLargeQuoteFields } from '@/config/components/body-content/quote/full-width-large-quote/full-width-large-quote'
import { StatsRowFields } from '@idx/puck-connector/config/components/body-content/stats/stats-row/stats-row'
import { quoteImageFields } from '@idx/puck-connector/config/components/body-content/quote/quote-image/quote-image'
import { TextMediaFields } from '@idx/puck-connector/config/components/body-content/text-media/text-media/text-media'

const config: Config = {
  components: {
    Section: sectionFields,
    SimplePageBanner: simplePageBannerFields,
    QuoteImage: quoteImageFields,
    FullWidthLargeQuote: fullWidthLargeQuoteFields,
    StatsRow: StatsRowFields,
    TextMedia: TextMediaFields,
  },
  root: root,
}

export default function examplePage() {
  return (
    <>
      <Head>
        <title>Simple page | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} template />
    </>
  )
}
