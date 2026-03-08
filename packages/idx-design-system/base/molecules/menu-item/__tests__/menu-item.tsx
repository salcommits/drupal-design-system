import React from 'react'
import { render, screen } from '@testing-library/react'
import { MenuItem } from '@/base/molecules/menu-item/menu-item'
import { renderJSON } from 'test-utils'

describe('MenuItem', () => {
  test('renders with default props', () => {
    const json = renderJSON(<MenuItem title="Test" />)
    expect(json).toMatchSnapshot()
  })

  test('renders with provided href', () => {
    const json = renderJSON(<MenuItem title="Test" href="/test" />)
    expect(json).toMatchSnapshot()
  })

  test('renders with arrow pointing down', () => {
    const { getByText } = render(<MenuItem title="Test" arrow="down" />)
    const menuItem = getByText('Test')
    const arrowIcon = menuItem.querySelector(
      'img[src="/assets/icons/icon-chevron_down-dark.svg"]',
    )
    expect(arrowIcon).toBeInTheDocument()
  })

  test('renders with arrow pointing right', () => {
    const { getByText } = render(<MenuItem title="Test" arrow="right" />)
    const menuItem = getByText('Test')
    const arrowIcon = menuItem.querySelector(
      'img[src="/assets/icons/icon-chevron_right-dark.svg"]',
    )
    expect(arrowIcon).toBeInTheDocument()
  })

  test('renders as active', () => {
    const { getByText } = render(<MenuItem title="Test" isActive />)
    const menuItem = getByText('Test')
    expect(menuItem).toHaveClass('active')
  })

  test('renders as a child item', () => {
    const { getByText } = render(<MenuItem title="Test" isChild />)
    const menuItem = getByText('Test')
    expect(menuItem).toHaveClass('child-item')
  })

  test('renders as active child item', () => {
    const { getByText } = render(<MenuItem title="Test" isChild isActive />)
    const menuItem = getByText('Test')
    expect(menuItem).toHaveClass('active')
    expect(menuItem).toHaveClass('child-item')
  })

  test('Sets target to _blank', () => {
    render(<MenuItem title="Test" target="_blank" />)
    const linkElement = screen.getByText('Test')
    expect(linkElement).toHaveAttribute('target', '_blank')
  })
})
