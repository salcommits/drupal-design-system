import { render } from '@testing-library/react'
import { SimplePageBanner } from '@idx/design-system/components/global/page-banners/simple-page-banner/simple-page-banner'

describe('SimplePageBanner', () => {
  const breadcrumbs = [
    { title: 'Breadcrumb 1', href: '/' },
    { title: 'Breadcrumb 2', href: '/' },
    { title: 'Breadcrumb 3', href: '/' },
    { title: 'Breadcrumb 4', href: '/' },
    { title: 'Breadcrumb 5', href: '' },
  ]

  test('renders with default props', () => {
    const { container } = render(
      <SimplePageBanner
        title="Simple page banner"
        subTitle="Lorem ipsum dolor sit amet consectetur."
        showBreadcrumbs={true}
        breadcrumbs={breadcrumbs}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('SimplePageBanner renders with default props', () => {
    const { container } = render(
      <SimplePageBanner
        title="Full width page banner"
        subTitle="Image or video background"
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with long title and subtitle', () => {
    const { container } = render(
      <SimplePageBanner
        title="This is a very long title for the full width page banner component"
        subTitle="This is a very long subtitle for the full width page banner component. It should wrap onto multiple lines if necessary."
        showBreadcrumbs={true}
        breadcrumbs={breadcrumbs}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with empty title and subtitle', () => {
    const { container } = render(
      <SimplePageBanner
        title=""
        subTitle=""
        breadcrumbs={breadcrumbs}
        showBreadcrumbs={true}
      />,
    )
    expect(container).toMatchSnapshot()
  })
})
