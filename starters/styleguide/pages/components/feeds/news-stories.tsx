import Head from 'next/head'

import initialData from '@/pages/components/feeds/news-stories-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { newsListingsFields } from '@idx/puck-connector/config/components/feeds/news-stories/news-listings/news-listings'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    NewsListings: newsListingsFields,
  },
  root: root,
}

export default function NewsStoriesPage() {
  return (
    <>
      <Head>
        <title>News Stories Components | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
