import Head from 'next/head'

import initialData from '@/pages/components/signposts/signpost-combinations-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { multipleSignpostsFields } from '@idx/puck-connector/config/components/signposts/signpost-combinations/multiple-signposts/multiple-signposts'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    MultipleSignposts: multipleSignpostsFields,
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
