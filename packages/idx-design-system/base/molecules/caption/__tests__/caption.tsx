import {
  Caption,
  CaptionType,
} from '@idx/design-system/base/molecules/caption/caption'
import { renderJSON } from 'test-utils'
import { SimpleLinkButton } from '@idx/design-system/base/molecules/buttons/buttons'
import { render, screen } from '@testing-library/react'

describe('Caption', () => {
  const mockProps: CaptionType = {
    title: {
      title: 'Title',
      heading: { size: 'm', level: 'h5' },
    },
    body: 'Body',
  }

  test('renders without errors', () => {
    const json = renderJSON(<Caption {...mockProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders with default values', () => {
    const json = renderJSON(<Caption />)
    expect(json).toMatchSnapshot()
  })

  test('renders with class name value', () => {
    const json = renderJSON(<Caption className={`custom`} />)
    expect(json.props.className).toContain('custom')
  })

  test('renders title, body and button when provided', () => {
    const component = (
      <Caption {...mockProps}>
        <SimpleLinkButton>Button</SimpleLinkButton>
      </Caption>
    )
    render(component)
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
    expect(screen.getByText('Button')).toBeInTheDocument()

    const json = renderJSON(component)
    expect(json).toMatchSnapshot()
  })
})
