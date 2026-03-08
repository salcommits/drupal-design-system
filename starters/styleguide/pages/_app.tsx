import { AppProps } from 'next/app'
import { IDXDesignSystemProvider } from '@idx/design-system/providers/IDXDesignSystemProvider'
import { merge, Theme } from 'theme-ui'
import Head from 'next/head'
import { Favicon } from '@/base/atoms/favicon/favicon'
import { ToastContainer, toast, Slide } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import './index.css'
import { theme } from '@idx/design-system/theme/theme'

// import themeOverrides from '@/config/theme-overrides.json'
import { config } from '@idx/design-system/config/config'

import * as fonts from '@/fonts'
import { useEffect, useState, createContext, useRef } from 'react'

let fontStyles = {}

Object.entries(fonts).forEach(([key, value]) => {
  const label = `${key.charAt(0).toUpperCase()}${key
    .replaceAll('_', ' ')
    .slice(1)}`
  fontStyles = { ...fontStyles, [label]: value.style.fontFamily }
})

const fontsTheme = {
  fonts: fontStyles,
  styles: {
    root: {
      fontFamily: fontStyles['Inter'],
    },
  },
}

const baseTheme = merge(theme, fontsTheme)

export const IDXStyleguideLoading = createContext([])

export default function App({ Component, pageProps }: AppProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [triggerDataRefresh, setTriggerDataRefresh] = useState(false)
  const isFirstRender = useRef(true)
  const refreshData = () => setTriggerDataRefresh((prev) => !prev)
  const [themeOverrides, setThemeOverrides] = useState<Theme | null>(null)

  useEffect(() => {
    // Perform the fetch inside useEffect to do it client-side
    const fetchThemeOverrides = async () => {
      setIsLoading(true)
      try {
        const response = await fetch('/api/theme-overrides')
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.statusText}`)
        }
        const data: Theme = await response.json()
        setThemeOverrides(data)
        setIsLoading(false)
        // Don't run success on first page render
        if (isFirstRender.current) {
          isFirstRender.current = false
        } else {
          toast.success('Saved!')
        }
      } catch (error) {
        console.error('Fetching theme overrides failed:', error)
        setThemeOverrides(null)
      }
    }

    fetchThemeOverrides()
  }, [triggerDataRefresh])

  const mergedTheme = themeOverrides
    ? merge(baseTheme, themeOverrides)
    : baseTheme

  return (
    <>
      <Head>
        <Favicon />
      </Head>
      <IDXDesignSystemProvider theme={mergedTheme} config={config}>
        <IDXStyleguideLoading.Provider
          value={[isLoading, setIsLoading, refreshData]}
        >
          <Component {...pageProps} />
          <ToastContainer
            position="bottom-right"
            autoClose={2000}
            hideProgressBar
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Slide}
          />
        </IDXStyleguideLoading.Provider>
      </IDXDesignSystemProvider>
    </>
  )
}
