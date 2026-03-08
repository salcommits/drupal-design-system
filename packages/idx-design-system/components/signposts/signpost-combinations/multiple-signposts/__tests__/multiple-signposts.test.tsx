import React from 'react'
import { render } from '@testing-library/react'
import {
  SignpostData,
  MultipleSignposts,
} from '@/components/signposts/signpost-combinations/multiple-signposts/multiple-signposts'

const routerPushMock = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
}))

describe('MultipleSignposts', () => {
  test('renders with default props', () => {
    const { container } = render(
      <MultipleSignposts signpostsData={[]} variation={''} />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with large-two variation', () => {
    const { container } = render(
      <MultipleSignposts signpostsData={[]} variation={'large-two'} />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with large-three variation', () => {
    const { container } = render(
      <MultipleSignposts signpostsData={[]} variation={'large-three'} />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with large-three variation', () => {
    const signpostsData: SignpostData[] = [
      {
        image: '/image1.jpg',
        imageAlt: 'Image 1',
        title: 'Title 1',
        heading: { size: 'l', level: 'h3' },
        sectionTitle: 'Section Title 1',
        description: 'Description 1',
        linkUrl: 'link1.com',
        linkTitle: 'Link 1',
      },
      {
        image: '/image2.jpg',
        imageAlt: 'Image 2',
        title: 'Title 2',
        heading: { size: 'l', level: 'h3' },
        sectionTitle: 'Section Title 2',
        description: 'Description 2',
        linkUrl: 'link2.com',
        linkTitle: 'Link 2',
      },
    ]

    const { container } = render(
      <MultipleSignposts signpostsData={signpostsData} />,
    )
    expect(container).toMatchSnapshot()
  })
})
