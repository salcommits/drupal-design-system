import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { renderJSON } from 'test-utils'
import { CarouselArrows } from '@/base/molecules/carousel-arrows/carousel-arrows'

describe('CarouselArrows', () => {
  test('renders default', () => {
    const json = renderJSON(<CarouselArrows />)
    expect(json).toMatchSnapshot()
  })
  test('renders the current page and total', () => {
    render(<CarouselArrows current={2} total={10} />)
    const label = screen.getByText('2 of 10')
    expect(label).toBeInTheDocument()
  })

  test('calls onIncrement and onDecrement correctly', () => {
    const onIncrementMock = jest.fn()
    const onDecrementMock = jest.fn()

    const { getByAltText } = render(
      <CarouselArrows
        current={2}
        total={5}
        onIncrement={onIncrementMock}
        onDecrement={onDecrementMock}
      />,
    )

    // Simulate button clicks
    fireEvent.click(getByAltText('chevron_left-icon'))
    fireEvent.click(getByAltText('chevron_right-icon'))

    // Ensure the functions are called correctly
    expect(onDecrementMock).toHaveBeenCalledTimes(1)
    expect(onIncrementMock).toHaveBeenCalledTimes(1)
  })

  test('renders in dark mode', () => {
    const json = renderJSON(<CarouselArrows mode="dark" />)
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-5)',
    )
  })

  test('renders in light mode by default', () => {
    const json = renderJSON(<CarouselArrows />)
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
})
