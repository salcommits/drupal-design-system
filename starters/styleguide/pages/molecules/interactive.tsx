import Head from 'next/head'
import { Config } from '@measured/puck'
import initialData from '@/pages/molecules/interactive-data.json'
import { sectionFields } from '@/components/puck/section'
import { accordionIndividualFields } from '@idx/puck-connector/config/base/molecules/accordion-individual/accordion-individual'
import { expandableContentFields } from '@idx/puck-connector/config/base/molecules/expandable-content/expandable-content'
import { root } from '@/components/puck/root'
import { Preview } from '@/components/puck/preview'
import { tabsItemFields } from '@idx/puck-connector/config/base/molecules/tabs-item/tabs-item'
import { tabsCollectionFields } from '@idx/puck-connector/config/base/molecules/tabs-collection/tabs-collection'
import { captionFields } from '@idx/puck-connector/config/base/molecules/caption/caption'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    Accordion: accordionIndividualFields,
    TabsItem: tabsItemFields,
    TabsCollection: tabsCollectionFields,
    ExpandableContent: expandableContentFields,
    Caption: captionFields,
  },
  root: root,
}

export default function MoleculesInteractivePage() {
  return (
    <>
      <Head>
        <title>Interactive Molecules | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
