import { matchers } from '@emotion/jest'
import '@testing-library/jest-dom'
import { create, MatchMediaMock } from 'match-media-mock'

expect.extend(matchers)

interface MockWindow extends Window {
  matchMedia: MatchMediaMock
}
global.window.matchMedia = create()
// Default screen size.
;(window as unknown as MockWindow).matchMedia.setConfig({
  type: 'screen',
  width: 1200,
})
