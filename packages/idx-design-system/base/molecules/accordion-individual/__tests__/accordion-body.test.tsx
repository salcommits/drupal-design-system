import { AccordionBody } from '@/base/molecules/accordion-individual/accordion-body'
import { render } from '@testing-library/react'

describe('Accordion body', () => {
  test('renders', () => {
    const { container } = render(
      <AccordionBody show={true}>Content</AccordionBody>,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders without showing when "show" is false', () => {
    const { container } = render(
      <AccordionBody show={false}>Content</AccordionBody>,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with children when "show" is true', () => {
    const { container } = render(
      <AccordionBody show={true}>Content</AccordionBody>,
    )
    expect(container).toMatchSnapshot()
  })
})
