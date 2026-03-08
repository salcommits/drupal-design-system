import { renderJSON } from 'test-utils'
import { BodyLink } from '@/base/molecules/body-link/body-link'

describe('Body link', () => {
  test('renders', () => {
    const json = renderJSON(<BodyLink href={'#'}>Link text</BodyLink>)
    expect(json).toMatchSnapshot()
  })
  test('renders dark', () => {
    const json = renderJSON(
      <BodyLink href={'#'} mode={'dark'} target={'_blank'}>
        Body Link
      </BodyLink>,
    )
    expect(json).toMatchSnapshot()
  })
})
