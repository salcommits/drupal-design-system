import { render, screen } from '@testing-library/react'
import {
  NewsItem,
  NewsItemPropsType,
} from '@idx/design-system/base/molecules/news-item/news-item'
import { renderJSON } from 'test-utils'
import renderer from 'react-test-renderer'

const routerPushMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
}))

describe('NewsItem', () => {
  const mockProps: NewsItemPropsType = {
    image: {
      src: '/assets/images/common/placeholder_1312x700.png',
      alt: 'The placeholder image.',
    },
    title: {
      title: 'Title',
      heading: { size: 'l', level: 'h4' },
    },
    category: {
      url: '#',
      title: 'Category tag',
    },
    date: '23 JAN 2024',
    body: 'Body',
    link: {
      title: 'Read story',
      url: '#',
    },
  }

  test('renders without errors', () => {
    const json = renderJSON(<NewsItem {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders title, body, category, date, body, link', () => {
    const component = <NewsItem {...mockProps} />
    render(component)
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Category tag')).toBeInTheDocument()
    expect(screen.getByText('23 JAN 2024')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
    expect(screen.getByText('Read story')).toBeInTheDocument()

    const json = renderJSON(component)
    expect(json).toMatchSnapshot()
  })

  test('changes the class when hovered', () => {
    const component = renderer.create(<NewsItem {...mockProps} />)
    let json = component.toJSON()
    expect(json).toMatchSnapshot()

    renderer.act(() => {
      json.props.onMouseEnter()
    })

    json = component.toJSON()
    expect(json).toMatchSnapshot()
    expect(json.children[0].props.className).toContain('hovered')

    renderer.act(() => {
      json.props.onMouseLeave()
    })

    json = component.toJSON()
    expect(json).toMatchSnapshot()
    expect(json.children[0].props.className).not.toContain('hovered')
  })

  test('any element is clickable', () => {
    const { getByText } = render(<NewsItem {...mockProps} />)
    const link = getByText('Title')
    link.click()
    expect(routerPushMock).toHaveBeenCalledTimes(1)
  })
})
