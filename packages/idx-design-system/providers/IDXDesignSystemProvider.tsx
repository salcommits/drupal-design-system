import { ThemeUIProvider, Theme } from 'theme-ui'
import { ReactNode, createContext } from 'react'

interface ConfigType {
  config: {
    component: Record<string, { overlay?: boolean }>
  }
}

export const IDXComponentConfig = createContext<ConfigType>({
  config: { component: {} },
})

export const IDXDesignSystemProvider = ({
  theme,
  children,
  config,
}: {
  theme: Theme
  children: ReactNode
  config: ConfigType['config']
}) => {
  return (
    <ThemeUIProvider theme={theme}>
      <IDXComponentConfig.Provider value={{ config }}>
        {children}
      </IDXComponentConfig.Provider>
    </ThemeUIProvider>
  )
}
