import React from 'react'
import { render } from '@testing-library/react'
import { TallFullWidthBanner } from '@/components/global/page-banners/tall-full-width-banner/tall-full-width-banner'
import { renderJSON } from 'test-utils'

describe('TallFullWidthBanner', () => {
  const image = {
    src: '/assets/images/common/placeholder_4096x1991.png',
    alt: 'Test Image',
  }
  const title = 'Test Title'
  const description = 'Test Description'
  const breadcrumbs = [
    { title: 'Home', href: '/' },
    { title: 'About', href: '/about' },
  ]
  const menuLinks = [
    { title: 'About', url: '/about' },
    { title: 'Our Products', url: '/our-products' },
    { title: 'Our Services', url: '/our-services' },
  ]

  test('renders', () => {
    const json = renderJSON(
      <TallFullWidthBanner
        image={image}
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        menuLinks={menuLinks}
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('left alignment', () => {
    const json = renderJSON(
      <TallFullWidthBanner image={image} title={title} align={'left'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with required props', () => {
    const json = renderJSON(<TallFullWidthBanner image={image} title={title} />)
    expect(json).toMatchSnapshot()
  })

  test('renders height in percentages', () => {
    const json = renderJSON(
      <TallFullWidthBanner image={image} title={title} height={'50%'} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with optional description', () => {
    const { getByText } = render(
      <TallFullWidthBanner
        image={image}
        title={title}
        description={description}
      />,
    )
    expect(getByText(description)).toBeInTheDocument()
  })

  test('renders breadcrumbs when provided', () => {
    const { getByText } = render(
      <TallFullWidthBanner
        image={image}
        title={title}
        breadcrumbs={breadcrumbs}
      />,
    )

    expect(getByText('Home')).toBeInTheDocument()
    expect(getByText('About')).toBeInTheDocument()
  })
})
