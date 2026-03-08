import { renderJSON } from 'test-utils'
import { Favicon, FaviconImage } from '@/base/atoms/favicon/favicon'

describe('Favicon', () => {
  test('should render the favicon with the correct sizes', () => {
    const json = renderJSON(<Favicon />)
    expect(json).toMatchSnapshot()
  })

  test('should render the favicon image with the correct size', () => {
    const json = renderJSON(<FaviconImage size={256} />)
    expect(json).toMatchSnapshot()

    expect(json.props.width).toBe(256)
    expect(json.props.height).toBe(256)
  })
})
