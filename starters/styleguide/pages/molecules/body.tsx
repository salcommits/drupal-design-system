import Head from 'next/head'
import { Config } from '@measured/puck'
import { columnsTextImageFields } from '@idx/puck-connector/config/base/molecules/columns-text-image/columns-text-image'
import { statFullFields } from '@idx/puck-connector/config/base/molecules/stat-full/stat-full'
import initialData from '@/pages/molecules/body-data.json'
import { sectionFields } from '@/components/puck/section'
import { introTextFields } from '@idx/puck-connector/config/base/molecules/intro-text/intro-text'
import { root } from '@/components/puck/root'
import { Preview } from '@/components/puck/preview'
import { youTubeVideoPlayerFields } from '@idx/puck-connector/config/base/molecules/youtube-video-player/youtube-video-player'
import { statSimpleFields } from '@idx/puck-connector/config/base/molecules/stat-simple/stat-simple'
import { quoteTextFields } from '@idx/puck-connector/config/base/molecules/quote-text/quote-text'

// Create puck component config
const config: Config = {
  components: {
    Section: sectionFields,
    IntroText: introTextFields,
    ColumnsTextImage: columnsTextImageFields,
    YouTubeVideoPlayer: youTubeVideoPlayerFields,
    StatFull: statFullFields,
    StatSimple: statSimpleFields,
    QuoteText: quoteTextFields,
  },
  root: root,
}

export default function MoleculesBodyPage() {
  return (
    <>
      <Head>
        <title>Body Molecules | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
