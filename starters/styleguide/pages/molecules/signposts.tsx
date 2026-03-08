import Head from 'next/head'
import { Config } from '@measured/puck'
import initialData from '@/pages/molecules/signposts-data.json'
import { sectionFields } from '@/components/puck/section'
import { root } from '@/components/puck/root'
import { Preview } from '@/components/puck/preview'
import { signpostLargeFields } from '@idx/puck-connector/config/base/molecules/signpost/signpost-large'
import { signpostMediumFields } from '@idx/puck-connector/config/base/molecules/signpost/signpost-medium'
import { signpostSmallFields } from '@idx/puck-connector/config/base/molecules/signpost/signpost-small'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    SignpostLarge: signpostLargeFields,
    SignpostMedium: signpostMediumFields,
    SignpostSmall: signpostSmallFields,
  },
  root: root,
}

export default function MoleculesSignpostsPage() {
  return (
    <>
      <Head>
        <title>Signposts Molecules | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
