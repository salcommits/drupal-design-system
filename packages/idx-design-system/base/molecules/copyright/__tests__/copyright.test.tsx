import { renderJSON } from 'test-utils'
import { Copyright } from '@/base/molecules/copyright/copyright'

describe('Copyright', () => {
  test('renders', () => {
    const json = renderJSON(<Copyright>Copyright Company</Copyright>)
    expect(json).toMatchSnapshot()
  })
})
