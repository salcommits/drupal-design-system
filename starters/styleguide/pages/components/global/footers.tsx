import Head from 'next/head'

import initialData from '@/pages/components/global/footers-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { footerSimpleFields } from '@idx/puck-connector/config/components/footer/simple/simple'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    FooterSimple: footerSimpleFields,
  },
  root: root,
}

export default function FootersPage() {
  return (
    <>
      <Head>
        <title>Footers Components | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
