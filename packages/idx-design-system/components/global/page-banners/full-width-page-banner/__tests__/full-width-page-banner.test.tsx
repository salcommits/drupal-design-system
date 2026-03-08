import { render } from '@testing-library/react'
import { FullWidthPageBanner } from '@/components/global/page-banners/full-width-page-banner/full-width-page-banner'

describe('FullWidthLargeQuote', () => {
  test('renders with default props', () => {
    const { container } = render(
      <FullWidthPageBanner
        title="Full width page banner"
        subTitle="Image or video background"
        image={{
          src: '/assets/images/common/placeholder_1600x480.png',
          alt: 'The placeholder image.',
        }}
        showBreadcrumbs={true}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with default props without breadcrumbs', () => {
    const { container } = render(
      <FullWidthPageBanner
        title="Full width page banner"
        subTitle="Image or video background"
        image={{
          src: '/assets/images/common/placeholder_1600x480.png',
          alt: 'The placeholder image.',
        }}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders light mode with default props', () => {
    const { container } = render(
      <FullWidthPageBanner
        title="Full width page banner"
        subTitle="Image or video background"
        image={{
          src: '/assets/images/common/placeholder_1600x480.png',
          alt: 'The placeholder image.',
        }}
        showBreadcrumbs={true}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with custom number of columns', () => {
    const { container } = render(
      <FullWidthPageBanner
        title="Full width page banner"
        subTitle="Image or video background"
        image={{
          src: '/assets/images/common/placeholder_1600x480.png',
          alt: 'The placeholder image.',
        }}
        columns={8}
        showBreadcrumbs={true}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with different image source and alt text', () => {
    const { container } = render(
      <FullWidthPageBanner
        title="Full width page banner"
        subTitle="Image or video background"
        image={{
          src: '/assets/images/another-image.png',
          alt: 'Another image alt text.',
        }}
        columns={10}
        showBreadcrumbs={true}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with long title and subtitle', () => {
    const { container } = render(
      <FullWidthPageBanner
        title="This is a very long title for the full width page banner component"
        subTitle="This is a very long subtitle for the full width page banner component. It should wrap onto multiple lines if necessary."
        image={{
          src: '/assets/images/common/placeholder_1600x480.png',
          alt: 'The placeholder image.',
        }}
        columns={10}
        showBreadcrumbs={true}
      />,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with empty title and subtitle', () => {
    const { container } = render(
      <FullWidthPageBanner
        title=""
        subTitle=""
        image={{
          src: '/assets/images/common/placeholder_1600x480.png',
          alt: 'The placeholder image.',
        }}
        columns={10}
        showBreadcrumbs={true}
      />,
    )
    expect(container).toMatchSnapshot()
  })
})
