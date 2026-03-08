import React from 'react'
import { CarouselLines } from '@/base/molecules/carousel-lines/carousel-lines'
import { renderJSON } from 'test-utils'
import { fireEvent, render, screen } from '@testing-library/react'

describe('Carousel lines', () => {
  const slides = [
    { title: 'Item 1' },
    { title: 'Item 2' },
    { title: 'Item 3' },
    { title: 'Item 4' },
    { title: 'Item 5' },
  ]
  test('Render (default, light mode)', () => {
    const json = renderJSON(<CarouselLines slides={slides} />)
    expect(json).toMatchSnapshot()
  })
  test('Render (empty)', () => {
    const json = renderJSON(<CarouselLines />)
    expect(json).toMatchSnapshot()
  })
  test('Render (default, dark mode)', () => {
    const json = renderJSON(<CarouselLines slides={slides} mode="dark" />)
    expect(json).toMatchSnapshot()
  })
  test('Render (show arrows)', () => {
    render(<CarouselLines slides={slides} />)
    expect(
      screen.getByRole('img', { name: 'chevron_left-icon' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'chevron_right-icon' }),
    ).toBeInTheDocument()
  })
  test('Render (arrow styles, light mode)', () => {
    const json = renderJSON(<CarouselLines slides={slides} />)
    const arrowLeft = json.children[0]
    expect(arrowLeft).toHaveStyleRule('background-color', 'transparent')
    expect(arrowLeft.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_left-dark.svg',
    )
    const arrowRight = json.children[2]
    expect(arrowRight).toHaveStyleRule('background-color', 'transparent')
    expect(arrowRight.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_right-dark.svg',
    )
  })
  test('Render (arrow styles, dark mode)', () => {
    const json = renderJSON(<CarouselLines slides={slides} mode="dark" />)
    const arrowLeft = json.children[0]
    expect(arrowLeft).toHaveStyleRule('background-color', 'transparent')
    expect(arrowLeft.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_left-light.svg',
    )
    const arrowRight = json.children[2]
    expect(arrowRight).toHaveStyleRule('background-color', 'transparent')
    expect(arrowRight.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_right-light.svg',
    )
  })
  test('Render (item styles, light mode)', () => {
    const json = renderJSON(<CarouselLines slides={slides} />)
    const item = json.children[1].children[0]
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-3)',
    )
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-2)',
      { target: ':hover' },
    )
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-2)',
      { target: ':focus' },
    )
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-2)',
      { target: ':focus:not(.active)' },
    )
  })
  test('Render (item styles, dark mode)', () => {
    const json = renderJSON(<CarouselLines slides={slides} mode="dark" />)
    const item = json.children[1].children[0]
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-light-25)',
    )
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-light-50)',
      { target: ':hover' },
    )
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-light-50)',
      { target: ':focus' },
    )
    expect(item).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-light-50)',
      { target: ':focus:not(.active)' },
    )
  })
  test('Arrow (left) click event', () => {
    render(<CarouselLines slides={slides} />)
    const arrowLeft = screen.getByRole('button', { name: 'chevron_left-icon' })
    fireEvent.click(arrowLeft)
    expect(arrowLeft.getAttribute('value')).toBe('3')
  })
  test('Arrow (right) click event', () => {
    render(<CarouselLines slides={slides} />)
    const arrowRight = screen.getByRole('button', {
      name: 'chevron_right-icon',
    })
    fireEvent.click(arrowRight)
    expect(arrowRight.getAttribute('value')).toBe('2')
  })
  test('Item click event', () => {
    render(<CarouselLines slides={slides} />)
    screen.getAllByRole('button', {}).map((item) => {
      if (item.getAttribute('class').indexOf('carousel-lines-item') !== -1) {
        const value = item.getAttribute('value')
        fireEvent.click(item)
        expect(item.getAttribute('value')).toBe(value.toString())
      }
    })
  })
  test('Custom height and border radius', () => {
    const json = renderJSON(
      <CarouselLines slides={slides} height={8} borderRadius={2} />,
    )
    expect(json).toMatchSnapshot()
  })
})
