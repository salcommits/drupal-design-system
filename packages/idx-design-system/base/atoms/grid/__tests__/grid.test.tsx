import { Grid } from '@/base/atoms/grid/grid'
import { renderJSON } from 'test-utils'
import { render } from '@testing-library/react'

describe('Grid - Grid', () => {
  test('renders', () => {
    const json = renderJSON(<Grid>Test</Grid>)
    expect(json).toMatchSnapshot()
  })
  test('styles passes through as expected', () => {
    const { container } = render(<Grid styles={{ bg: 'primary.1' }}>Test</Grid>)
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'background-color',
      'primary.1',
    )
  })
  test('nested width reduces width into the space of 10 cols', () => {
    const { container } = render(<Grid variant="nested">Test</Grid>)
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'padding-left',
      '176px',
      {
        media: 'screen and (min-width: 52em)',
      },
    )
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'padding-right',
      '176px',
      {
        media: 'screen and (min-width: 52em)',
      },
    )
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'padding-left',
      'medium3',
      {
        media: 'screen and (min-width: 40em)',
      },
    )
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'padding-right',
      'medium3',
      {
        media: 'screen and (min-width: 40em)',
      },
    )
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'padding-left',
      'medium3',
    )
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'padding-right',
      'medium3',
    )
  })
  test('columns drop from 12 per row to 4 per row', () => {
    const { container } = render(<Grid>Test</Grid>)
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'grid-template-columns',
      'repeat(12, 1fr)',
      {
        media: 'screen and (min-width: 40em)',
      },
    )
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'grid-template-columns',
      'repeat(4, 1fr)',
    )
  })
  test('changes gap property responsively', () => {
    const { container } = render(<Grid>Test</Grid>)
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'grid-gap',
      'small2',
    )

    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'grid-gap',
      'small3',
      {
        media: 'screen and (min-width: 40em)',
      },
    )
    expect(container.firstChild?.firstChild).toHaveStyleRule(
      'grid-gap',
      'small1',
      {
        media: 'screen and (min-width: 52em)',
      },
    )
  })
  test('renders children', () => {
    const json = renderJSON(
      <Grid>
        <p>Test 234</p>
      </Grid>,
    )
    expect(JSON.stringify(json.children[0].children)).toBe(
      '[{"type":"p","props":{},"children":["Test 234"]}]',
    )
  })
})
