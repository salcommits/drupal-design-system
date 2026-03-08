import Head from 'next/head'

import initialData from '@/pages/components/body-content/quote-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { fullWidthLargeQuoteFields } from '@idx/puck-connector/config/components/body-content/quote/full-width-large-quote/full-width-large-quote'
import { quoteImageFields } from '@idx/puck-connector/config/components/body-content/quote/quote-image/quote-image'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    FullWidthLargeQuote: fullWidthLargeQuoteFields,
    QuoteImage: quoteImageFields,
  },
  root: root,
}

export default function QuotePage() {
  return (
    <>
      <Head>
        <title>Quote Components | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
