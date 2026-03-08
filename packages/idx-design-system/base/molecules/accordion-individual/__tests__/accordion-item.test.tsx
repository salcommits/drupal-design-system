import { AccordionItem } from '@/base/molecules/accordion-individual/accordion-item'
import { render } from '@testing-library/react'
import { fireEvent } from '@testing-library/react'

describe('Accordion item (light)', () => {
  test('renders', () => {
    const { container } = render(
      <AccordionItem
        title="Accordion Title"
        heading={{ size: 's', level: 'h6' }}
        active={false}
      >
        Content
      </AccordionItem>,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with active state', () => {
    const { container } = render(
      <AccordionItem
        title="Accordion Title"
        heading={{ size: 's', level: 'h6' }}
        active={true}
      >
        Content
      </AccordionItem>,
    )
    expect(container).toMatchSnapshot()
  })

  test('toggles active state on click', () => {
    const { container, getByText } = render(
      <AccordionItem
        title="Accordion Title"
        heading={{ size: 's', level: 'h6' }}
        active={false}
      >
        Content
      </AccordionItem>,
    )

    fireEvent.click(getByText('Accordion Title'))
    expect(container).toMatchSnapshot()

    fireEvent.click(getByText('Accordion Title'))
    expect(container).toMatchSnapshot()
  })
})

describe('Accordion item (dark)', () => {
  test('renders', () => {
    const { container } = render(
      <AccordionItem
        title="Accordion Title"
        heading={{ size: 's', level: 'h6' }}
        active={false}
        mode="dark"
      >
        Content
      </AccordionItem>,
    )
    expect(container).toMatchSnapshot()
  })

  test('toggles active state on click', () => {
    const { container, getByText } = render(
      <AccordionItem
        title="Accordion Title"
        heading={{ size: 's', level: 'h6' }}
        active={false}
        mode="dark"
      >
        Content
      </AccordionItem>,
    )

    fireEvent.click(getByText('Accordion Title'))
    expect(container).toMatchSnapshot()

    fireEvent.click(getByText('Accordion Title'))
    expect(container).toMatchSnapshot()
  })
})
