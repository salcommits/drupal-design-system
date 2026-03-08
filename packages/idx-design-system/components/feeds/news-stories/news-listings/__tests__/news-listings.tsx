import { render, screen } from '@testing-library/react'
import {
  NewsListings,
  NewsListingsPropsType,
} from '@idx/design-system/components/feeds/news-stories/news-listings/news-listings'
import { renderJSON } from 'test-utils'
import { NewsItemPropsType } from '@idx/design-system/base/molecules/news-item/news-item'

const routerPushMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
}))

describe('NewsListings', () => {
  const items: NewsItemPropsType[] = []
  for (let i = 0; i < 4; i++) {
    items.push({
      image: {
        src: '/assets/images/common/placeholder_1312x700.png',
        alt: 'The placeholder image.',
      },
      title: {
        title: 'Title',
        heading: { size: 'l', level: 'h4' },
      },
      category: {
        title: 'Category',
        url: '#',
      },
      date: '23 JAN 2024',
      body: 'Body',
      link: {
        title: 'Read story',
        url: '#',
      },
    })
  }

  const mockProps: NewsListingsPropsType = {
    title: {
      title: 'News',
      heading: { size: 'l', level: 'h4' },
    },
    link: {
      title: 'View all',
      url: '#',
    },
    items: items,
  }

  test('renders without errors', () => {
    const json = renderJSON(<NewsListings {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders title, link', () => {
    const component = <NewsListings {...mockProps} />
    render(component)
    expect(screen.getByText('News')).toBeInTheDocument()
    expect(screen.getByText('View all')).toBeInTheDocument()

    const json = renderJSON(component)
    expect(json).toMatchSnapshot()
  })

  test('renders with columns (2)', () => {
    const component = <NewsListings {...mockProps} columns={2} />
    render(component)
    const buttons = screen.getAllByText('Read story')
    expect(buttons).toHaveLength(2)
  })

  test('renders with columns (3)', () => {
    const component = <NewsListings {...mockProps} columns={3} />
    render(component)
    const buttons = screen.getAllByText('Read story')
    expect(buttons).toHaveLength(3)
  })

  test('renders with variation', () => {
    const json = renderJSON(
      <NewsListings {...mockProps} variation={'without-image'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with empty items', () => {
    const component = <NewsListings {...mockProps} items={[]} />
    render(component)
    const buttons = screen.queryByText('Read story')
    expect(buttons).not.toBeInTheDocument()
  })
})
