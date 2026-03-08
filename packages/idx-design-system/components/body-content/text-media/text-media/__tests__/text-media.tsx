import { renderJSON } from 'test-utils'
import { TextMedia } from '@/components/body-content/text-media/text-media/text-media'
import { MatchMediaMock } from 'match-media-mock'

interface MockWindow extends Window {
  matchMedia: MatchMediaMock
}

;(window as unknown as MockWindow).matchMedia.setConfig({
  type: 'screen',
  width: 1200,
})

describe('TextMedia', () => {
  const image = {
    src: '/assets/images/common/placeholder_1312x700.png',
    alt: 'The placeholder image.',
  }

  test('renders without errors', () => {
    const json = renderJSON(<TextMedia image={image} />)
    expect(json).toMatchSnapshot()
  })

  test('renders image left position with medium size', () => {
    const json = renderJSON(
      <TextMedia image={image} variation={'text-left-5050'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders image right position with medium size', () => {
    const json = renderJSON(
      <TextMedia image={image} variation={'text-right-5050'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders image left position with large size', () => {
    const json = renderJSON(
      <TextMedia image={image} variation={'text-left-4060'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders image right position with medium size', () => {
    const json = renderJSON(
      <TextMedia image={image} variation={'text-right-6040'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders in mobile view mode', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 400,
    })
    const json = renderJSON(<TextMedia image={image} />)
    expect(json).toMatchSnapshot()
  })

  test('renders in tablet view mode', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 800,
    })
    const json = renderJSON(<TextMedia image={image} />)
    expect(json).toMatchSnapshot()
  })
})
