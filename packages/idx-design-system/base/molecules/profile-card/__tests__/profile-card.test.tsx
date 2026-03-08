import { renderJSON } from 'test-utils'
import {
  ProfileCard,
  ProfileCardProps,
} from '@/base/molecules/profile-card/profile-card'
import { render, fireEvent } from '@testing-library/react'

describe('ProfileCard', () => {
  const mockProps: ProfileCardProps = {
    name: {
      title: 'Name Text',
      heading: {
        size: 's',
        level: 'h6',
      },
    },
    title: 'Title Text',
    image: {
      src: '/example.jpg',
      alt: 'Example Image',
    },
    button: {
      variant: 'text-link',
      iconLeft: '',
      iconRight: 'icon-right',
    },
  }

  test('render ProfileCard component', () => {
    const json = renderJSON(<ProfileCard {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('should toggle active state on click', () => {
    const { container } = render(<ProfileCard {...mockProps} />)
    const card = container.querySelector('.profile-card--content')
    expect(card).not.toHaveClass('active')
    fireEvent.click(card)
    expect(card).toHaveClass('active')
    fireEvent.click(card)
    expect(card).not.toHaveClass('active')
  })

  test('should toggle hovered state on mouse enter and leave', () => {
    const { container } = render(<ProfileCard {...mockProps} />)
    const card = container.querySelector('.profile-card--content')
    expect(card).not.toHaveClass('hovered')
    fireEvent.mouseEnter(card)
    expect(card).toHaveClass('hovered')
    fireEvent.mouseLeave(card)
    expect(card).not.toHaveClass('hovered')
  })
})
