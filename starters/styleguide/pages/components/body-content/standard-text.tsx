import Head from 'next/head'
import initialData from '@/pages/components/body-content/standard-text-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { root } from '@/components/puck/root'
import { IntroTextFields } from '@idx/puck-connector/config/components/body-content/standard-text/intro-text/intro-text'

const config: Config = {
  components: {
    Section: sectionFields,
    IntroText: IntroTextFields,
  },
  root: root,
}

export default function StandardTextPage() {
  return (
    <>
      <Head>
        <title>Standard Text Components | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
