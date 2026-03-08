import Head from 'next/head'
import { Config } from '@measured/puck'
import initialData from '@/pages/components/body-content/stats-data.json'
import { sectionFields } from '@/components/puck/section'
import { root } from '@/components/puck/root'
import { Preview } from '@/components/puck/preview'
import { StatsRowFields } from '@idx/puck-connector/config/components/body-content/stats/stats-row/stats-row'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    StatsRow: StatsRowFields,
  },
  root: root,
}

export default function BodyContentStatsPage() {
  return (
    <>
      <Head>
        <title>Body content - Stats | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
