import { render, screen } from '@testing-library/react'
import {
  IntroText,
  IntroTextType,
} from '@idx/design-system/base/molecules/intro-text/intro-text'
import { SimpleLinkButton } from '@/base/molecules/buttons/buttons'
import { renderJSON } from 'test-utils'

describe('IntroText', () => {
  const mockProps: IntroTextType = {
    sectionTitle: 'Section',
    mainTitle: {
      title: 'Title',
      heading: { size: 'm', level: 'h2' },
    },
    body: <p>Body</p>,
  }

  test('renders without errors', () => {
    const json = renderJSON(<IntroText {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders sectionTitle, mainTitle, body and button when provided', () => {
    const component = (
      <IntroText {...mockProps} body={<p>Body</p>}>
        <SimpleLinkButton>Button</SimpleLinkButton>
      </IntroText>
    )
    render(component)
    expect(screen.getByText('Section')).toBeInTheDocument()
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
    expect(screen.getByText('Button')).toBeInTheDocument()

    const json = renderJSON(component)
    expect(json).toMatchSnapshot()
  })

  test('limits the number of rendered child buttons to 3', () => {
    render(
      <IntroText>
        <SimpleLinkButton>Button</SimpleLinkButton>
        <SimpleLinkButton>Button</SimpleLinkButton>
        <SimpleLinkButton>Button</SimpleLinkButton>
        <SimpleLinkButton>Button</SimpleLinkButton>
      </IntroText>,
    )
    const buttons = screen.getAllByText('Button')
    expect(buttons).toHaveLength(3)
  })

  test('ignores non-button components in children', () => {
    const NonButtonComponent = () => <div>Not a button</div>
    render(
      <IntroText>
        <NonButtonComponent />
        <NonButtonComponent />
        <NonButtonComponent />
      </IntroText>,
    )
    const buttons = screen.queryByText('Not a button')
    expect(buttons).not.toBeInTheDocument()
  })
})
