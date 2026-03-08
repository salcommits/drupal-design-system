import { AccordionIndividual } from '@/base/molecules/accordion-individual/accordion-individual'
import { render, screen, fireEvent } from '@testing-library/react'

describe('Accordion header (light)', () => {
  test('renders', () => {
    const { container } = render(
      <AccordionIndividual
        title="Accordion Title"
        isActive={false}
        onClick={() => {}}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('border has base.1 as color', () => {
    render(
      <AccordionIndividual
        title="Accordion Title"
        isActive={false}
        onClick={() => {}}
      />,
    )
    const accordionElement = screen.getByText('Accordion Title')
    expect(accordionElement).toHaveStyle({
      'border-color': 'base.1',
    })
  })

  test('Accordion toggles active state on click', () => {
    const onClickMock = jest.fn()
    render(
      <AccordionIndividual
        title="Accordion Title"
        isActive={false}
        onClick={onClickMock}
      />,
    )

    const accordionElement = screen.getByText('Accordion Title')
    fireEvent.click(accordionElement)

    expect(onClickMock).toHaveBeenCalledTimes(1)
  })

  test('Accordion header has different style when active', () => {
    render(
      <AccordionIndividual
        title="Accordion Title"
        isActive={true}
        onClick={() => {}}
      />,
    )

    const accordionElement = screen.getByText('Accordion Title')
    expect(accordionElement).toHaveStyle({
      color: 'base.1',
    })
  })

  test('Accordion header has different style on hover', () => {
    render(
      <AccordionIndividual
        title="Accordion Title"
        isActive={true}
        onClick={() => {}}
      />,
    )

    const accordionElement = screen.getByText('Accordion Title')
    fireEvent.mouseOver(accordionElement)

    expect(accordionElement).toHaveStyle({
      color: 'base.1',
    })
  })
})

describe('Accordion header (dark)', () => {
  test('renders', () => {
    const { container } = render(
      <AccordionIndividual
        title="Accordion Title"
        isActive={false}
        onClick={() => {}}
        mode="dark"
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('border has base.5 as color', () => {
    render(
      <AccordionIndividual
        title="Accordion Title"
        isActive={false}
        onClick={() => {}}
        mode="dark"
      />,
    )
    const accordionElement = screen.getByText('Accordion Title')
    expect(accordionElement).toHaveStyle({
      'border-color': 'var(--theme-ui-colors-base-5)',
    })
  })
})
