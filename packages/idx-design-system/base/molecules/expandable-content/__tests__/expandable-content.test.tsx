import React from 'react'
import { render, screen } from '@testing-library/react'
import {
  ExpandableContent,
  ExpandableContentPropsType,
} from '@/base/molecules/expandable-content/expandable-content'
import { renderJSON } from 'test-utils'

const testProps: ExpandableContentPropsType = {
  bodyL:
    'Lorem ipsum dolor sit amet consectetur. Consequat sit tristique lacus metus diam nibh eu. Nunc in ornare sit scelerisque mauris lobortis in nisi laoreet.',
  image: {
    src: '/assets/images/common/placeholder_1312x700.png',
    alt: 'The placeholder image.',
  },
  stats: [
    {
      statFigure: '28%',
      statTitle: 'Lorem ipsum dolor sit amet consectetur.',
    },
    {
      statFigure: '28%',
      statTitle: 'Lorem ipsum dolor sit amet consectetur.',
    },
    {
      statFigure: '28%',
      statTitle: 'Lorem ipsum dolor sit amet consectetur.',
    },
  ],
  bodyS:
    'Lorem ipsum dolor sit amet consectetur. Consequat sit tristique lacus metus diam nibh eu. Nunc in ornare sit scelerisque mauris lobortis in nisi laoreet. Senectus lacus scelerisque eget donec massa. Risus mauris tortor commodo egestas blandit accumsan lectus arcu. Scelerisque sagittis est adipiscing eu luctus ipsum. Purus pharetra semper eu quisque amet orci viverra. Pharetra ipsum odio aenean leo lorem dictumst arcu morbi egestas. Cras condimentum consectetur nulla nunc massa nullam sapien in non. Pulvinar adipiscing sit mi donec.',
  buttons: ['Button1', 'Button2'],
  quote: {
    quote:
      'Lorem ipsum dolor sit amet consectetur. Augue id dui leo faucibus suspendisse. Aliquam viverra elit sed faucibus orci mi ut integer. Velit mauris purus pellentesque dui euismod bibendum. Nisi sed vitae egestas morbi adipiscing. Sit.', // Actual string content
    quoteAuthor: 'Author',
    quoteRole: 'Role',
  },
}

describe('ExpandableContent', () => {
  test('renders without errors', () => {
    const json = renderJSON(<ExpandableContent {...testProps} />)
    expect(json).toMatchSnapshot()
  })

  test('renders image correctly', () => {
    render(<ExpandableContent {...testProps} />)
    const imageAltText = testProps.image.alt
    const imageElement = screen.getByAltText(imageAltText)
    expect(imageElement).toBeInTheDocument()
  })

  test('renders bodyL content correctly', () => {
    render(<ExpandableContent {...testProps} />)
    const bodyL =
      'Lorem ipsum dolor sit amet consectetur. Consequat sit tristique lacus metus diam nibh eu. Nunc in ornare sit scelerisque mauris lobortis in nisi laoreet.'
    expect(screen.getByText(bodyL)).toBeInTheDocument()
  })

  test('renders quote correctly', () => {
    render(<ExpandableContent {...testProps} />)
    const quoteText = new RegExp(testProps.quote.quote)
    expect(screen.getByText(quoteText)).toBeInTheDocument()
  })

  test('renders bodyS content correctly', () => {
    render(<ExpandableContent {...testProps} />)
    const bodyS =
      'Lorem ipsum dolor sit amet consectetur. Consequat sit tristique lacus metus diam nibh eu. Nunc in ornare sit scelerisque mauris lobortis in nisi laoreet. Senectus lacus scelerisque eget donec massa. Risus mauris tortor commodo egestas blandit accumsan lectus arcu. Scelerisque sagittis est adipiscing eu luctus ipsum. Purus pharetra semper eu quisque amet orci viverra. Pharetra ipsum odio aenean leo lorem dictumst arcu morbi egestas. Cras condimentum consectetur nulla nunc massa nullam sapien in non. Pulvinar adipiscing sit mi donec.'
    expect(screen.getByText(bodyS)).toBeInTheDocument()
  })
})
