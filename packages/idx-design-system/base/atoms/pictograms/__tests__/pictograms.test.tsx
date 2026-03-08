import { Pictogram } from '@/base/atoms/pictograms/pictograms'
import { renderJSON } from 'test-utils'

describe('Pictograms', () => {
  test('renders', () => {
    const json = renderJSON(
      <Pictogram name="test" mode="light" height={100} width={100} />,
    )
    expect(json).toMatchSnapshot()
  })
  test('is dark mode', () => {
    const json = renderJSON(
      <Pictogram name="test" mode="light" height={100} width={100} />,
    )
    expect(json.props.src).toBe('/assets/pictograms/pictogram-test-light.svg')
  })
})
