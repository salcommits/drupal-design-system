import { renderJSON } from 'test-utils'
import { MatchMediaMock } from 'match-media-mock'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { Search } from '@/base/molecules/search/search'
import { createHeaderSimple } from '@/base/molecules/header/__tests__/header.test'
import { HeaderSimple } from '@/base/molecules/header/header'

interface MockWindow extends Window {
  matchMedia: MatchMediaMock
}
;(window as unknown as MockWindow).matchMedia.setConfig({
  type: 'screen',
  width: 1200,
})

describe('Search', () => {
  test('renders on tablet', () => {
    const json = renderJSON(createSearch())
    expect(json).toMatchSnapshot()
  })
  test('Search input change', async () => {
    const { container } = render(createSearch())

    // Await for the promise.
    await act(async () => {
      await fireEvent.change(screen.getByPlaceholderText('Search'), {
        target: { value: 'sus' },
      })
    })
    expect(screen.getAllByText('Sus')).toHaveLength(5)
    expect(screen.getByText('tainability & ESG')).toBeInTheDocument()
    expect(container).toMatchSnapshot()
  })
  test('Open/close search', async () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    render(createHeaderSimple(true))
    fireEvent.click(screen.getByTitle('Open search'))
    expect(screen.getByTitle('Close search')).toBeInTheDocument()
    fireEvent.click(screen.getByTitle('Close search'))
    expect(screen.getByTitle('Open search')).toBeInTheDocument()
  })
  test('Without search promise callback', async () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    render(
      <HeaderSimple
        search={true}
        searchFetchFunction={undefined}
      ></HeaderSimple>,
    )
    fireEvent.click(screen.getByTitle('Open search'))
    // Await for the promise.
    await act(async () => {
      await fireEvent.change(screen.getByPlaceholderText('Search'), {
        target: { value: 'sus' },
      })
    })
    expect(screen.queryByText('Sus')).not.toBeInTheDocument()
  })
})

/**
 * Creates search test.
 */
function createSearch() {
  return (
    <Search
      closeCallback={() => {}}
      fetchFunction={() =>
        new Promise((resolve) =>
          resolve({
            pages: [
              { title: 'Sustainability & ESG', url: '#' },
              { title: 'Our Sustainability Pillars ', url: '#' },
            ],
            search: [
              { title: 'Sustainability', url: '#' },
              { title: 'Sustainable Development', url: '#' },
              { title: 'Sustainable Future', url: '#' },
            ],
          }),
        )
      }
    />
  )
}
