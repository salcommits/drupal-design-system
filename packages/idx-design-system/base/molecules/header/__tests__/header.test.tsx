import { renderJSON } from 'test-utils'
import { HeaderSimple } from '@/base/molecules/header/header'
import { MatchMediaMock } from 'match-media-mock'
import { fireEvent, render, screen } from '@testing-library/react'
import { Div } from '@/base/atoms/grid/div'
import { Text } from 'theme-ui'

interface MockWindow extends Window {
  matchMedia: MatchMediaMock
}
;(window as unknown as MockWindow).matchMedia.setConfig({
  type: 'screen',
  width: 1200,
})

describe('Header (simple)', () => {
  test('renders', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple />)
    expect(json).toMatchSnapshot()
  })
  test('renders on tablet', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    const json = renderJSON(<HeaderSimple />)
    expect(json).toMatchSnapshot()
  })
  test('Click on menu in tablet', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    render(createHeaderSimple())
    fireEvent.click(screen.getByTitle('Open menu'))
    expect(screen.getByTitle('Close menu')).toBeInTheDocument()
  })
  test('Scroll test', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    const { container } = render(
      <Div styles={{ minHeight: '1800px' }}>
        {createHeaderSimple()}
        <Div styles={{ minHeight: '1700px' }}></Div>
        <Text>FOO</Text>
      </Div>,
    )

    fireEvent.scroll(window, { target: { scrollY: 100 } })
    expect(container.firstChild?.firstChild?.firstChild).toHaveStyleRule(
      'top',
      '-64px',
    )
  })
  test('Scroll down and up again', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    const { container } = render(
      <Div styles={{ minHeight: '1800px' }}>
        {createGradientSimpleHeader()}
        <Div styles={{ minHeight: '1700px' }}></Div>
        <Text>FOO</Text>
      </Div>,
    )

    fireEvent.scroll(window, { target: { scrollY: 100 } })
    fireEvent.scroll(window, { target: { scrollY: 200 } })

    expect(container.firstChild?.firstChild?.firstChild).toHaveStyleRule(
      'top',
      '-64px',
    )
    fireEvent.scroll(window, { target: { scrollY: 0 } })
    expect(container.firstChild?.firstChild?.firstChild).toHaveStyleRule(
      'top',
      '0',
    )
  })
  test('Click on menu in tablet and back', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    render(createHeaderSimple())
    fireEvent.click(screen.getByTitle('Open menu'))
    fireEvent.click(screen.getByText('Back'))
    expect(screen.getByTitle('Open menu')).toBeInTheDocument()
  })
  test('renders sticky', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple transitions={false} />)
    expect(json).toMatchSnapshot()
  })
  test('Has search button', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createHeaderSimple(true, 5))
    expect(
      json.children[0].children[0].children[1].children[0].children[1]
        .children[0].children[0].children[0].props.src,
    ).toBe('/assets/icons/icon-search-dark.svg')
  })
  test('Has menu burger on mobile/tablet', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    const json = renderJSON(createHeaderSimple(true, 5))
    expect(
      json.children[0].children[0].children[1].children[0].children[1]
        .children[0].children[0].children[0].props.src,
    ).toBe('/assets/icons/icon-menu-dark.svg')
  })
  test('Has correct number of links', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createHeaderSimple(true, 5))
    const links =
      json.children[0].children[0].children[1].children[0].children[0]
        .children[0]
    expect(links.children).toHaveLength(5)
  })
  test('Has no links', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createHeaderSimple(false, 0))
    const links = json.children[0].children[0].children[1].children[0]
    expect(links.children).toBeNull()
  })
  test("Hasn't search button", () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createHeaderSimple(false, 5))
    expect(json).toMatchSnapshot()
  })

  test('With search and links', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createHeaderSimple(true, 5))
    expect(json).toMatchSnapshot()
  })
  test('renders position (left)', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple position={'left'} />)
    expect(json).toMatchSnapshot()
  })
  test('renders position (center)', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple position={'center'} />)
    expect(json).toMatchSnapshot()
  })
  test('renders position (right)', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple position={'right'} />)
    expect(json).toMatchSnapshot()
  })
  test('renders with custom style', () => {
    const customStyle = { backgroundColor: 'red', color: 'white' }
    const json = renderJSON(<HeaderSimple styles={customStyle} />)
    expect(json).toMatchSnapshot()
  })
})

describe('Header (simple) with Gradient', () => {
  ;(window as unknown as MockWindow).matchMedia.setConfig({
    type: 'screen',
    width: 1200,
  })
  test('renders', () => {
    const json = renderJSON(<HeaderSimple overlay />)
    expect(json).toMatchSnapshot()
  })
  test('renders on tablet', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    const json = renderJSON(<HeaderSimple />)
    expect(json).toMatchSnapshot()
  })
  test('Click on menu in tablet', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    render(createGradientSimpleHeader())
    fireEvent.click(screen.getByTitle('Open menu'))
    expect(screen.getByTitle('Close menu')).toBeInTheDocument()
  })
  test('Click on menu in tablet and back', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 600,
    })
    render(createGradientSimpleHeader())
    fireEvent.click(screen.getByTitle('Open menu'))
    fireEvent.click(screen.getByText('Back'))
    expect(screen.getByTitle('Open menu')).toBeInTheDocument()
  })
  test('Has gradient', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createGradientSimpleHeader(true, 5))
    expect(json.children[0]).toHaveStyleRule(
      'background',
      'linear-gradient(180deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0) 100%)',
    )
  })
  test('Has search button', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createGradientSimpleHeader(true, 5))
    expect(
      json.children[0].children[0].children[1].children[0].children[1]
        .children[0].children[0].children[0].props.src,
    ).toBe('/assets/icons/icon-search-light.svg')
  })
  test('Has correct number of links', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createGradientSimpleHeader(true, 5))
    const links =
      json.children[0].children[0].children[1].children[0].children[0]
        .children[0]
    expect(links.children).toHaveLength(5)
  })
  test('Has no links', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createGradientSimpleHeader(false, 0))
    const links = json.children[0].children[0].children[1].children[0]
    expect(links.children).toBeNull()
  })
  test("Hasn't search button", () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createGradientSimpleHeader(false, 5))
    expect(json).toMatchSnapshot()
  })
  test('With search and links', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(createGradientSimpleHeader(true, 5))
    expect(json).toMatchSnapshot()
  })
  test('renders position (left)', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple overlay position={'left'} />)
    expect(json).toMatchSnapshot()
  })
  test('renders position (center)', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple overlay position={'center'} />)
    expect(json).toMatchSnapshot()
  })
  test('renders position (right)', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    const json = renderJSON(<HeaderSimple overlay position={'right'} />)
    expect(json).toMatchSnapshot()
  })
  test('Render 9 elements', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 1200,
    })
    render(createHeaderSimple(true, 9))
    expect(screen.queryByText('Hidden item')).toBeNull()
  })
})

/**
 * Creates a header for the test.
 *
 */
export function createHeaderSimple(
  search: boolean = false,
  countLinks: number = 0,
) {
  const titles = [
    'About',
    'Our Products',
    'Our Services',
    'Sustainability',
    'Careers',
    'Media',
    'Contact',
    'Location',
    'Hidden item',
  ]

  const links = []
  for (let i = 0; i < countLinks; i++) {
    links.push({
      url: '#',
      title: titles[i],
      target: i % 2 === 0 ? '_blank' : null,
      children: [
        {
          url: '#',
          title: titles[i],
          target: i % 2 === 0 ? '_blank' : null,
          children: [
            {
              url: '#',
              title: titles[i],
              target: i % 2 === 0 ? '_blank' : null,
            },
          ],
        },
      ],
    })
  }

  return <HeaderSimple search={search} menuLinks={links} logoAlt={'Logo alt'} />
}

/**
 * Creates a header for the test.
 *
 */
function createGradientSimpleHeader(
  search: boolean = false,
  countLinks: number = 0,
) {
  const titles = [
    'About',
    'Our Products',
    'Our Services',
    'Sustainability',
    'Careers',
    'Media',
    'Contact',
    'Location',
    'Hidden item',
  ]

  const links = []
  for (let i = 0; i < countLinks; i++) {
    links.push({
      url: '#',
      title: titles[i],
      target: i % 2 === 0 ? '_blank' : null,
      children: [
        {
          url: '#',
          title: titles[i],
          target: i % 2 === 0 && '_blank',
          children: [
            {
              url: '#',
              title: titles[i],
              target: i % 2 === 0 && '_blank',
            },
          ],
        },
      ],
    })
  }

  return (
    <HeaderSimple
      search={search}
      menuLinks={links}
      logoAlt={'Logo alt'}
      overlay
    />
  )
}
