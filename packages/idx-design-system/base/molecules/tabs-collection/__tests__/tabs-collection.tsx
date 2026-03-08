import React from 'react'
import { TabsCollection } from '@/base/molecules/tabs-collection/tabs-collection'
import { renderJSON } from 'test-utils'
import { fireEvent, render, screen } from '@testing-library/react'
import { MatchMediaMock } from 'match-media-mock'

interface MockWindow extends Window {
  matchMedia: MatchMediaMock
}

;(window as unknown as MockWindow).matchMedia.setConfig({
  type: 'screen',
  width: 1200,
})

describe('Tabs collection', () => {
  const tabs = [
    { title: 'Tab title 1' },
    { title: 'Tab title 2' },
    { title: 'Tab title 3' },
    { title: 'Tab title 4' },
    { title: 'Tab title 5' },
    { title: 'Tab title 6' },
    { title: 'Tab title 7' },
    { title: 'Tab title 8' },
  ]
  test('Render (default)', () => {
    const json = renderJSON(<TabsCollection tabs={tabs} />)
    expect(json).toMatchSnapshot()
  })
  test('Render (empty tabs)', () => {
    const json = renderJSON(<TabsCollection />)
    expect(json).toMatchSnapshot()
  })
  test('Render (visible)', () => {
    const json = renderJSON(<TabsCollection tabs={tabs} visible={5} />)
    expect(json).toMatchSnapshot()
  })
  test('Render (dark mode)', () => {
    const json = renderJSON(
      <TabsCollection tabs={tabs} visible={5} mode="dark" />,
    )
    expect(json).toMatchSnapshot()
  })
  test('Render (visible, id)', () => {
    const json = renderJSON(
      <TabsCollection tabs={tabs} visible={5} selected={1} from={3} />,
    )
    expect(json).toMatchSnapshot()
  })
  test('Render (visible, changed start position)', () => {
    const json = renderJSON(
      <TabsCollection tabs={tabs} visible={5} selected={2} from={2} />,
    )
    expect(json).toMatchSnapshot()
    expect(json.children[0].props.value).toBe(1)
    expect(json.children[2].props.value).toBe(3)
  })
  test('Arrow (left) click event', () => {
    render(<TabsCollection tabs={tabs} />)
    const arrowLeft = screen.getByRole('button', { name: 'chevron_left-icon' })
    fireEvent.click(arrowLeft)
    expect(arrowLeft.getAttribute('value')).toBe('6')
  })
  test('Arrow (right) click event', () => {
    render(<TabsCollection tabs={tabs} />)
    const arrowRight = screen.getByRole('button', {
      name: 'chevron_right-icon',
    })
    fireEvent.click(arrowRight)
    expect(arrowRight.getAttribute('value')).toBe('2')
  })
  test('Item has click event', () => {
    render(<TabsCollection tabs={tabs} visible={5} selected={0} from={0} />)
    const item = screen.getByText('Tab title 3')
    fireEvent.click(item)
    const arrowLeft = screen.getByRole('button', { name: 'chevron_left-icon' })
    expect(arrowLeft.getAttribute('value')).toBe('1')
    const arrowRight = screen.getByRole('button', {
      name: 'chevron_right-icon',
    })
    expect(arrowRight.getAttribute('value')).toBe('3')
  })
  test('Render (mobile))', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 400,
    })
    const json = renderJSON(<TabsCollection tabs={tabs} />)
    expect(json.children[1].children).toHaveLength(2)
  })
  test('Render (tablet))', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 800,
    })
    const json = renderJSON(<TabsCollection tabs={tabs} />)
    expect(json.children[1].children).toHaveLength(3)
  })
})
