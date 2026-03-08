import React from 'react'
import { TabsItem } from '@/base/molecules/tabs-item/tabs-item'
import { renderJSON } from 'test-utils'
import { fireEvent, render, screen } from '@testing-library/react'

describe('Tabs item (light)', () => {
  test('renders', () => {
    const json = renderJSON(<TabsItem>Tab</TabsItem>)
    expect(json).toMatchSnapshot()
  })
  test('Tab has click function', () => {
    const json = renderJSON(
      <TabsItem onClick={() => {}}>Tab active individual</TabsItem>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Tab has correct css for light mode hover state', () => {
    const json = renderJSON(<TabsItem>Tab</TabsItem>)
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-2)', {
      target: ':hover',
    })
  })
  test('Tab has correct css for light mode focus state', () => {
    const json = renderJSON(<TabsItem>Tab</TabsItem>)
    expect(json).toHaveStyleRule('border', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'border-color',
      'var(--theme-ui-colors-base-1)',
      {
        target: ':focus',
      },
    )
  })
  test('Tab has correct css for light mode active state', () => {
    const json = renderJSON(<TabsItem active>Tab</TabsItem>)
    expect(json).toHaveStyleRule('border-bottom', '2px solid', {
      target: '.active',
    })
    expect(json).toHaveStyleRule(
      'border-color',
      'var(--theme-ui-colors-base-1)',
      {
        target: '.active',
      },
    )
  })
  test('Tab has value', () => {
    const json = renderJSON(
      <TabsItem active value={1}>
        Tab
      </TabsItem>,
    )
    expect(json.props.value).toBe(1)
  })
  test('Tab has click event for light mode active state', () => {
    const title = 'Tab active individual'
    render(<TabsItem active>{title}</TabsItem>)
    const tab = screen.getByText(title)
    fireEvent.click(tab)
    expect(tab).toBeInTheDocument()
  })
  test('Tab has sliced title', () => {
    const title =
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper pharetra orci sit amet feugiat. Donec ac porta neque. Nunc eleifend hendrerit gravida. Duis ut ligula a dolor faucibus vestibulum'
    const tab = renderJSON(<TabsItem active>{title}</TabsItem>)
    expect(tab.children[0].children[0]).toHaveLength(90)
    expect(tab.children[0].children[0].slice(-3)).toEqual('...')
  })
})

describe('Tabs item (dark)', () => {
  test('renders', () => {
    const json = renderJSON(<TabsItem mode="dark">Tab</TabsItem>)
    expect(json).toMatchSnapshot()
  })
  test('Tab has click function', () => {
    const json = renderJSON(
      <TabsItem onClick={() => {}}>Tab active individual</TabsItem>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Tab has correct css for dark mode hover state', () => {
    const json = renderJSON(<TabsItem mode="dark">Tab</TabsItem>)
    expect(json).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-tints-light-50)',
      {
        target: ':hover',
      },
    )
  })
  test('Tab has correct css for dark mode focus state', () => {
    const json = renderJSON(<TabsItem mode="dark">Tab</TabsItem>)
    expect(json).toHaveStyleRule('border', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'border-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: ':focus',
      },
    )
  })
  test('Tab has correct css for dark mode active state', () => {
    const json = renderJSON(
      <TabsItem mode="dark" active>
        Tab
      </TabsItem>,
    )
    expect(json).toHaveStyleRule('border-bottom', '2px solid', {
      target: '.active',
    })
    expect(json).toHaveStyleRule(
      'border-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: '.active',
      },
    )
  })
  test('Tab has value', () => {
    const json = renderJSON(
      <TabsItem mode="dark" active value={1}>
        Tab
      </TabsItem>,
    )
    expect(json.props.value).toBe(1)
  })
  test('Tab has click event for dark mode active state', () => {
    const title = 'Tab active individual'
    render(
      <TabsItem mode="dark" active>
        {title}
      </TabsItem>,
    )
    const tab = screen.getByText(title)
    fireEvent.click(tab)
    expect(tab).toBeInTheDocument()
  })
  test('Tab has sliced title for dark mode', () => {
    const title =
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper pharetra orci sit amet feugiat. Donec ac porta neque. Nunc eleifend hendrerit gravida. Duis ut ligula a dolor faucibus vestibulum'
    const tab = renderJSON(
      <TabsItem mode="dark" active>
        {title}
      </TabsItem>,
    )
    expect(tab.children[0].children[0]).toHaveLength(90)
    expect(tab.children[0].children[0].slice(-3)).toEqual('...')
  })
})
