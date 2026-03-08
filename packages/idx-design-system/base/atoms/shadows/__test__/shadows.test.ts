import { shadows } from '@/base/atoms/shadows/styles/shadows'

describe('Shadows', () => {
  test('has not changed', () => {
    expect(shadows).toMatchSnapshot()
  })
})
