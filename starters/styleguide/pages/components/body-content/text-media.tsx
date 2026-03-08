import Head from 'next/head'
import initialData from '@/pages/components/body-content/text-media-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { TextMediaFields } from '@idx/puck-connector/config/components/body-content/text-media/text-media/text-media'

const config: Config = {
  components: {
    Section: sectionFields,
    TextMedia: TextMediaFields,
  },
  root: root,
}

export default function TextMediaPage() {
  return (
    <>
      <Head>
        <title>Text Media Components | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
