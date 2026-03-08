import { AppProps } from 'next/app'
import Router from 'next/router'
import { syncDrupalPreviewRoutes } from 'next-drupal'

import { Inter } from 'next/font/google'

import { config } from '@/config/config'
import 'styles/globals.css'
import { IDXDesignSystemProvider } from '@/providers/IDXDesignSystemProvider'
const inter = Inter({ subsets: ['latin'] })
import { theme } from '@idx/design-system/theme/theme'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={inter.className}>
      <IDXDesignSystemProvider theme={theme} config={config}>
        <Component {...pageProps} />
      </IDXDesignSystemProvider>
    </div>
  )
}

Router.events.on('routeChangeStart', function (path) {
  syncDrupalPreviewRoutes(path)
})
