import { PaginationNumbers } from '@/base/molecules/pagination-numbers/pagination-numbers'
import { renderJSON } from 'test-utils'
import { fireEvent, render, screen } from '@testing-library/react'

describe('Pagination numbers (light)', () => {
  test('renders', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={2}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with empty links', () => {
    const json = renderJSON(
      <PaginationNumbers currentPosition={1} links={[]} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with minimum position', () => {
    const json = renderJSON(
      <PaginationNumbers currentPosition={1} links={['/1', '/2', '/3']} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with maximum position', () => {
    const json = renderJSON(
      <PaginationNumbers currentPosition={3} links={['/1', '/2', '/3']} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with currentPosition equal to 1', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={1}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with currentPosition greater than links.length', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={10}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with currentPosition greater than links.length - 4', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={0}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with currentPosition equal to 4', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={4}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with currentPosition equal to links.length - 3', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={6}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with currentPosition equal to links.length - 4', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={5}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('Has active className if active item otherwise not', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={2}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    expect(json.children[2].props.className).not.toContain('active')
    expect(json.children[3].props.className).toContain('active')
  })

  test('onClick event', () => {
    let currentPage = 5
    const setCurrentPage = (page: number) => {
      currentPage = page
    }

    render(
      <PaginationNumbers
        onPageChange={setCurrentPage}
        currentPosition={currentPage}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    fireEvent.click(screen.getByText('4'))
    expect(currentPage).toBe(3)
  })

  test('onClick event on previous page', () => {
    let currentPage = 5
    const setCurrentPage = (page: number) => {
      currentPage = page
    }

    render(
      <PaginationNumbers
        onPageChange={setCurrentPage}
        currentPosition={currentPage}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    fireEvent.click(screen.getByTitle('Previous page'))
    expect(currentPage).toBe(4)
  })

  test('onClick event on next page', () => {
    let currentPage = 5
    const setCurrentPage = (page: number) => {
      currentPage = page
    }

    render(
      <PaginationNumbers
        onPageChange={setCurrentPage}
        currentPosition={currentPage}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
      />,
    )
    fireEvent.click(screen.getByTitle('Next page'))
    expect(currentPage).toBe(6)
  })

  test('renders with truncationOffset greater than links.length', () => {
    const json = renderJSON(
      <PaginationNumbers currentPosition={2} links={['/1', '/2']} />,
    )
    expect(json).toMatchSnapshot()
  })
})

describe('Pagination arrows (dark)', () => {
  test('renders', () => {
    const json = renderJSON(
      <PaginationNumbers
        currentPosition={2}
        links={['/1', '/2', '/3', '/4', '/5', '/6', '/7', '/8', '/9']}
        mode="dark"
      />,
    )
    expect(json).toMatchSnapshot()
  })
})
