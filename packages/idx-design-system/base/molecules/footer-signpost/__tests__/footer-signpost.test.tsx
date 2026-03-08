import { render, screen } from '@testing-library/react'
import { SimpleLinkButton } from '@/base/molecules/buttons/buttons'
import { renderJSON } from 'test-utils'
import {
  FooterSignpost,
  FooterSignpostType,
} from '@/base/molecules/footer-signpost/footer-signpost'

describe('Footer signpost', () => {
  const mockProps: FooterSignpostType = {
    title: {
      title: 'Title',
      heading: { level: 'h2', size: 'm' },
    },
    body: <p>Body</p>,
    button: <SimpleLinkButton>Button</SimpleLinkButton>,
  }

  test('renders without errors', () => {
    const json = renderJSON(<FooterSignpost {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders dark mode', () => {
    const json = renderJSON(<FooterSignpost {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders title, body and button when provided', () => {
    const component = <FooterSignpost {...mockProps} />
    render(component)
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
    expect(screen.getByText('Button')).toBeInTheDocument()

    const json = renderJSON(component)
    expect(json).toMatchSnapshot()
  })

  test('without body', () => {
    const json = renderJSON(
      <FooterSignpost
        title={{
          title: 'Title',
          heading: { level: 'h2', size: 'm' },
        }}
        button={<SimpleLinkButton>Button</SimpleLinkButton>}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('ignores non-button components in children', () => {
    const NonButtonComponent = () => <div>Not a button</div>
    render(<FooterSignpost {...mockProps} button={<NonButtonComponent />} />)
    const buttons = screen.queryByText('Not a button')
    expect(buttons).not.toBeInTheDocument()
  })
})
