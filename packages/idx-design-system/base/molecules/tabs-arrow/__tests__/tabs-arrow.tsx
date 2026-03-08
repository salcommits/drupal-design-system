import React from 'react'
import {
  TabsArrowLeft,
  TabsArrowRight,
} from '@/base/molecules/tabs-arrow/tabs-arrow'
import { renderJSON } from 'test-utils'
import { fireEvent, render, screen } from '@testing-library/react'

describe('Tabs arrows (light)', () => {
  test('Tab arrow left', () => {
    const json = renderJSON(<TabsArrowLeft value={1} />)
    expect(json).toMatchSnapshot()
  })
  test('Tab arrow right', () => {
    const json = renderJSON(<TabsArrowRight value={1} />)
    expect(json).toMatchSnapshot()
  })
  test('Right has chevron_left as icon', () => {
    render(<TabsArrowLeft />)
    const prevArrow = screen.getByRole('img', { name: 'chevron_left-icon' })
    expect(prevArrow).toBeInTheDocument()
  })
  test('Left has chevron_right as icon', () => {
    render(<TabsArrowRight />)
    const prevArrow = screen.getByRole('img', { name: 'chevron_right-icon' })
    expect(prevArrow).toBeInTheDocument()
  })
  test('Tab has correct css for light mode', () => {
    const json = renderJSON(<TabsArrowLeft />)
    expect(json).toHaveStyleRule('opacity', '60%')
  })
  test('Tab has correct css for light mode hover state', () => {
    const json = renderJSON(<TabsArrowLeft />)
    expect(json).toHaveStyleRule('opacity', '100%', {
      target: ':hover',
    })
  })
  test('Tab has correct css for light mode focus state', () => {
    const json = renderJSON(<TabsArrowLeft />)
    expect(json).toHaveStyleRule('opacity', '100%', {
      target: ':focus',
    })
  })
  test('Tab has click event on left arrow for light mode active state', () => {
    render(<TabsArrowLeft />)
    const arrowLeft = screen.getByAltText('chevron_left-icon')
    fireEvent.click(arrowLeft)
    expect(arrowLeft).toBeInTheDocument()
  })
  test('Tab has click event on right arrow for light mode active state', () => {
    render(<TabsArrowRight />)
    const arrowLeft = screen.getByAltText('chevron_right-icon')
    fireEvent.click(arrowLeft)
    expect(arrowLeft).toBeInTheDocument()
  })
})

describe('Tabs arrows (dark)', () => {
  test('Tab arrow left', () => {
    const json = renderJSON(<TabsArrowLeft mode="dark" value={1} />)
    expect(json).toMatchSnapshot()
  })
  test('Tab arrow right', () => {
    const json = renderJSON(<TabsArrowRight mode="dark" value={1} />)
    expect(json).toMatchSnapshot()
  })
  test('Left has chevron_left as icon', () => {
    const json = renderJSON(<TabsArrowLeft mode="dark" />)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_left-light.svg',
    )
  })
  test('Right has chevron_right as icon', () => {
    const json = renderJSON(<TabsArrowRight mode="dark" />)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_right-light.svg',
    )
  })
  test('Tab has correct css for dark mode', () => {
    const json = renderJSON(<TabsArrowLeft mode="dark" />)
    expect(json).toHaveStyleRule('opacity', '60%')
  })
  test('Tab has correct css for dark mode hover state', () => {
    const json = renderJSON(<TabsArrowLeft mode="dark" />)
    expect(json).toHaveStyleRule('opacity', '100%', {
      target: ':hover',
    })
  })
  test('Tab has correct css for dark mode focus state', () => {
    const json = renderJSON(<TabsArrowLeft mode="dark" />)
    expect(json).toHaveStyleRule('opacity', '100%', {
      target: ':focus',
    })
  })
  test('Tab has click event on left arrow for dark mode active state', () => {
    render(<TabsArrowLeft />)
    const arrowLeft = screen.getByAltText('chevron_left-icon')
    fireEvent.click(arrowLeft)
    expect(arrowLeft).toBeInTheDocument()
  })
  test('Tab has click event on right arrow for dark mode active state', () => {
    render(<TabsArrowRight />)
    const arrowLeft = screen.getByAltText('chevron_right-icon')
    fireEvent.click(arrowLeft)
    expect(arrowLeft).toBeInTheDocument()
  })
})
