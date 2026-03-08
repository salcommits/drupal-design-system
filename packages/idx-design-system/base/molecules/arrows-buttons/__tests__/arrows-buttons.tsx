import {
  ArrowButtonLeft,
  ArrowButtonRight,
} from '@/base/molecules/arrows-buttons/arrows-buttons'
import { renderJSON } from 'test-utils'
import { fireEvent, render, screen } from '@testing-library/react'

describe('Arrows buttons (light)', () => {
  test('renders', () => {
    const json = renderJSON(
      <>
        <ArrowButtonLeft />
        <ArrowButtonRight />
      </>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Right has chevron_right as icon', () => {
    const json = renderJSON(<ArrowButtonRight />)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_right-light.svg',
    )
  })
  test('Left has chevron_left as icon', () => {
    const json = renderJSON(<ArrowButtonLeft />)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_left-light.svg',
    )
  })
  test('has correct css for light mode', () => {
    const json = renderJSON(<ArrowButtonLeft />)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-1)',
    )
    expect(json).toHaveStyleRule(
      'padding',
      'clamp(8px, calc(8px + calc(0 * (100vw - 768px))), 8px)',
    )
  })
  test('has correct css for light mode hover state', () => {
    const json = renderJSON(<ArrowButtonLeft />)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-2)',
      {
        target: ':hover',
      },
    )
  })
  test('has correct css for light mode hover state', () => {
    const json = renderJSON(<ArrowButtonLeft />)
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-3)',
      {
        target: ':focus',
      },
    )
  })

  test('renders with onClick prop', () => {
    const onClickMock = jest.fn()
    render(<ArrowButtonLeft onClick={onClickMock} />)

    fireEvent.click(screen.getByTitle('Previous page'))

    expect(onClickMock).toHaveBeenCalled()
  })
})
describe('Arrows buttons (dark)', () => {
  test('renders', () => {
    const json = renderJSON(
      <>
        <ArrowButtonLeft mode="dark" />
        <ArrowButtonRight mode="dark" />
      </>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Right has chevron_right as icon', () => {
    const json = renderJSON(<ArrowButtonRight mode="dark" />)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_right-dark.svg',
    )
  })
  test('Left has chevron_left as icon', () => {
    const json = renderJSON(<ArrowButtonLeft mode="dark" />)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_left-dark.svg',
    )
  })
  test('has correct css for dark mode', () => {
    const json = renderJSON(<ArrowButtonLeft mode="dark" />)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-5)',
    )
    expect(json).toHaveStyleRule(
      'padding',
      'clamp(8px, calc(8px + calc(0 * (100vw - 768px))), 8px)',
    )
  })
  test('has correct css for dark mode hover state', () => {
    const json = renderJSON(<ArrowButtonLeft mode="dark" />)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-3)',
      {
        target: ':hover',
      },
    )
  })
  test('has correct css for dark mode hover state', () => {
    const json = renderJSON(<ArrowButtonLeft mode="dark" />)
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-2)',
      {
        target: ':focus',
      },
    )
  })
})

describe('Arrows buttons', () => {
  test('renders with correct href', () => {
    const href = '/some-page'
    const jsonLeft = renderJSON(<ArrowButtonLeft href={href} />)
    const jsonRight = renderJSON(<ArrowButtonRight href={href} />)

    expect(jsonLeft.props.href).toBe(href)
    expect(jsonRight.props.href).toBe(href)
  })
  test('renders transparent', () => {
    const json = renderJSON(
      <>
        <ArrowButtonLeft transparent onClick={() => {}} />
        <ArrowButtonRight transparent onClick={() => {}} />
        <ArrowButtonLeft mode="dark" transparent onClick={() => {}} />
        <ArrowButtonRight mode="dark" transparent onClick={() => {}} />
        <ArrowButtonLeft onClick={() => {}} />
        <ArrowButtonRight onClick={() => {}} />
        <ArrowButtonLeft mode="dark" onClick={() => {}} />
        <ArrowButtonRight mode="dark" onClick={() => {}} />
      </>,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with correct height and width', () => {
    const height = 30
    const width = 30
    const jsonLeft = renderJSON(
      <ArrowButtonLeft height={height} width={width} />,
    )
    const jsonRight = renderJSON(
      <ArrowButtonRight height={height} width={width} />,
    )
    const iconLeft = jsonLeft.children[0].children[0]
    const iconRight = jsonRight.children[0].children[0]

    expect(iconLeft.props.height).toBe(height)
    expect(iconLeft.props.width).toBe(width)

    expect(iconRight.props.height).toBe(height)
    expect(iconRight.props.width).toBe(width)
  })
})
