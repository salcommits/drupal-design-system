import { Signpost, SignpostPropsType } from '@/base/molecules/signpost/signpost'
import { render } from '@testing-library/react'
import renderer from 'react-test-renderer'
import { renderJSON } from 'test-utils'

const routerPushMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
}))

describe('Signpost', () => {
  beforeEach(() => {
    jest.resetAllMocks()
  })

  const mockProps: SignpostPropsType = {
    image: {
      src: '/example.jpg',
      alt: 'Example Image',
    },
    title: {
      title: 'Title Text',
      heading: { size: 's', level: 'h3' },
    },
    link: {
      url: 'https://example.com',
      label: 'Link Label',
    },
    size: 'large',
  }

  test('Render with link', () => {
    const json = renderJSON(<Signpost {...mockProps} size="large" />)
    expect(json).toMatchSnapshot()
    expect(json.children[1].children[0].children[1].type).toEqual('a')
  })

  test('renders large component correctly with default props', () => {
    const { getByText, getByAltText } = render(
      <Signpost
        {...mockProps}
        section_title="Section Title"
        description="Description Text"
        size="large"
      />,
    )
    // Check if elements rendered with provided props
    expect(getByText('Section Title')).toBeInTheDocument()
    expect(getByText('Title Text')).toBeInTheDocument()
    expect(getByText('Description Text')).toBeInTheDocument()
    expect(getByAltText('Example Image')).toBeInTheDocument()
    expect(getByText('Link Label')).toBeInTheDocument()
  })

  test('changes the class when hovered', () => {
    const component = renderer.create(<Signpost {...mockProps} size="large" />)
    let tree = component.toJSON()
    expect(tree).toMatchSnapshot()

    // manually trigger the callback
    renderer.act(() => {
      tree.props.onMouseEnter()
    })
    // re-rendering
    tree = component.toJSON()
    expect(tree).toMatchSnapshot()
    expect(tree.children[1].props.className).toContain('hovered')

    // manually trigger the callback
    renderer.act(() => {
      tree.props.onMouseLeave()
    })
    // re-rendering
    tree = component.toJSON()
    expect(tree).toMatchSnapshot()
    expect(tree.children[1].props.className).not.toContain('hovered')
  })

  test('title rendered with correct heading', () => {
    const { getByText } = render(
      <Signpost
        {...mockProps}
        size="large"
        title={{ title: 'Title test', heading: { level: 'h6', size: 's' } }}
      />,
    )
    const title = getByText('Title test')
    expect(title.tagName).toBe('H6')
  })

  test('any element is clickable', () => {
    const { getByText } = render(<Signpost {...mockProps} size="large" />)
    const link = getByText('Title Text')
    link.click()
    expect(routerPushMock).toHaveBeenCalledTimes(1)
  })

  test('image has correct ratio and size', () => {
    // Build the same component with different sizes.
    const jsonLarge = renderJSON(<Signpost {...mockProps} size="large" />)
    const jsonMedium = renderJSON(<Signpost {...mockProps} size="medium" />)
    // Check if the ratio is correct.
    expect(jsonLarge.children[0].children[0].children[0]).toHaveStyleRule(
      'padding-bottom',
      '60%',
    )
    expect(jsonMedium.children[0].children[0].children[0]).toHaveStyleRule(
      'padding-bottom',
      '100%',
    )
    // Is gap set correctly for section-wrap
    expect(jsonLarge.children[1]).toHaveStyleRule('gap', '10px')
    expect(jsonMedium.children[1]).toHaveStyleRule(
      'gap',
      'clamp(8px, calc(8px + calc(0.004807692307692308 * (100vw - 768px))), 12px)',
    )
    // Is gap set correctly for section.
    expect(jsonLarge.children[1].children[0]).toHaveStyleRule(
      'gap',
      'clamp(16px, calc(16px + calc(0.009615384615384616 * (100vw - 768px))), 24px)',
    )
    expect(jsonMedium.children[1].children[0]).toHaveStyleRule('gap', '0')
  })

  test('link displayed correctly for different sizes', () => {
    // Build the same component with different sizes.
    const jsonLarge = renderJSON(<Signpost {...mockProps} size="large" />)
    const jsonSmall = renderJSON(<Signpost {...mockProps} size="small" />)
    // Check if the link is displayed correctly.
    expect(jsonLarge.children[1].children[0].children[1].type).toEqual('a')
    expect(jsonSmall.children[1].children[1].type).toEqual('a')
  })

  test('description displayed correctly for different sizes', () => {
    // Build the same component with different sizes.
    const jsonLarge = renderJSON(
      <Signpost {...mockProps} description="Description Text" size="large" />,
    )
    const jsonSmall = renderJSON(
      <Signpost {...mockProps} description="Description Text" size="small" />,
    )
    // Check if the description is displayed correctly.
    expect(
      jsonLarge.children[1].children[0].children[0].children[1].type,
    ).toEqual('p')
    expect(
      jsonLarge.children[1].children[0].children[0].children[1].props.className,
    ).toContain('BodyM')
    expect(
      jsonSmall.children[1].children[0].children[0].children[1].type,
    ).toEqual('p')
    expect(
      jsonSmall.children[1].children[0].children[0].children[1].props.className,
    ).toContain('BodyS')
  })
})
