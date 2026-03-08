import { spacing } from '@/base/atoms/spacing/styles/spacing'

describe('Spacing', () => {
  test('has not changed', () => {
    expect(spacing).toMatchSnapshot()
  })
})
