import Head from 'next/head'
import { Config } from '@measured/puck'
import initialData from '@/pages/molecules/feeds-data.json'
import { sectionFields } from '@/components/puck/section'
import { root } from '@/components/puck/root'
import { Preview } from '@/components/puck/preview'
import { newsItemFields } from '@idx/puck-connector/config/base/molecules/news-item/news-item'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    NewsItem: newsItemFields,
  },
  root: root,
}

export default function MoleculesFeedsPage() {
  return (
    <>
      <Head>
        <title>Feeds Molecules | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
