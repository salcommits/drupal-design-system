import { radius } from '@/base/atoms/radius/styles/radius'

describe('Radius', () => {
  test('has not changed', () => {
    expect(radius).toMatchSnapshot()
  })
})
