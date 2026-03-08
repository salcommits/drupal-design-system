import { renderJSON } from 'test-utils'
import { Image } from '@/base/atoms/image/Image'

describe('Image', () => {
  test('renders correctly', () => {
    const json = renderJSON(<Image src={''} alt={''} />)
    expect(json).toMatchSnapshot()
  })
})
