import { StatFullItem } from '@/base/molecules/stat-full/stat-full'
import { renderJSON } from 'test-utils'
import { render } from '@testing-library/react'
import { screen } from '@testing-library/dom'

describe('Stat Full item', () => {
  test('renders', () => {
    const json = renderJSON(
      <StatFullItem
        pictogram="pictogram"
        stat="stat"
        title="title"
        body="description"
        align="left"
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('is all props optional', () => {
    const json = renderJSON(<StatFullItem />)
    expect(json).toMatchSnapshot()
  })

  test('link has correct text', () => {
    const json = renderJSON(<StatFullItem link={{ url: '#', text: 'text' }} />)
    expect(json.children[1].children[0].props).toHaveProperty('href', '#')
  })

  test('has people_group dark pictogram', () => {
    render(<StatFullItem pictogram="people_group" />)
    const pic = screen.getByRole('img')
    expect(pic).toHaveAttribute(
      'src',
      expect.stringMatching(
        '/assets/pictograms/pictogram-people_group-dark.svg',
      ),
    )
  })

  test('pictogram mode is dark', () => {
    render(<StatFullItem pictogram="pictogram" />)
    const pic = screen.getByRole('img')
    expect(pic).toHaveAttribute(
      'src',
      expect.stringContaining('pictogram-dark'),
    )
  })

  test('has correct css', () => {
    const json = renderJSON(<StatFullItem />)
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-2)')
  })

  test('has correct css for left align', () => {
    const json = renderJSON(<StatFullItem align="left" />)
    expect(json).toHaveStyleRule('text-align', 'left')
    expect(json.children[1].props.className).toContain('align-left')
  })

  test('has correct css for center align', () => {
    const json = renderJSON(<StatFullItem align="center" />)
    expect(json).toHaveStyleRule('text-align', 'center')
    expect(json.children[1].props.className).toContain('align-center')
  })
})
