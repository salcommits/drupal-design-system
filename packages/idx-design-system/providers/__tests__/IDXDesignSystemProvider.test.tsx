import { IDXDesignSystemProvider } from '@/providers/IDXDesignSystemProvider'
import { theme } from '@/theme/theme'
import { config } from '@/config/config'
import { renderJSON } from 'test-utils'

describe('Theme UI provider', () => {
  test('renders', () => {
    const json = renderJSON(
      <IDXDesignSystemProvider config={config} theme={theme}>
        Link text
      </IDXDesignSystemProvider>,
    )
    expect(json).toMatchSnapshot()
  })
})
