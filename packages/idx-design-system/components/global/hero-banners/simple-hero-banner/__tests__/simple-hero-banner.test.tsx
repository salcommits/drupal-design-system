import { render } from '@testing-library/react'
import { SimpleHeroBanner } from '@/components/global/hero-banners/simple-hero-banner/simple-hero-banner'
import theme from '@/theme/theme'
import { IDXDesignSystemProvider } from '@/providers/IDXDesignSystemProvider'
import { ReactNode } from 'react'

const configWithOverlay = {
  component: {
    'simple-hero-banner': {
      overlay: true,
    },
  },
}

const configWithoutOverlay = {
  component: {
    'simple-hero-banner': {
      overlay: false,
    },
  },
}

const menuLinks = [
  { title: 'Link 1', text: 'Link 1', url: '/' },
  { title: 'Link 2', text: 'Link 2', url: '/' },
]

const TestComponent = ({
  overlay = true,
  children,
}: {
  overlay?: boolean
  children: ReactNode
}) => {
  return (
    <IDXDesignSystemProvider
      theme={theme}
      config={overlay ? configWithOverlay : configWithoutOverlay}
    >
      {children}
    </IDXDesignSystemProvider>
  )
}

describe('SimpleHeroBanner', () => {
  test('renders with default props', () => {
    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={menuLinks}
        />
      </TestComponent>,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders without menu links', () => {
    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
        />
      </TestComponent>,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with columns set to 12', () => {
    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={[]}
          columns={12}
        />
      </TestComponent>,
    )
    expect(container).toMatchSnapshot()
  })

  test('renders with buttons', () => {
    const buttons = [
      <button key="button1">Button 1</button>,
      <button key="button2">Button 2</button>,
    ]

    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={[]}
          buttons={buttons}
        />
      </TestComponent>,
    )

    expect(container).toMatchSnapshot()
  })

  test('renders with align set to left', () => {
    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={[]}
          align="left"
        />
      </TestComponent>,
    )

    expect(container).toMatchSnapshot()
  })

  test('renders with height set to 800px', () => {
    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={[]}
          height="800px"
        />
      </TestComponent>,
    )

    expect(container).toMatchSnapshot()
  })

  test('renders with specified styles', () => {
    const align = 'center'
    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={[]}
          align={align}
        />
      </TestComponent>,
    )

    expect(container).toMatchSnapshot()
  })

  test('renders with overlay true', () => {
    const overlay = true
    const { container } = render(
      <TestComponent>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={[]}
          overlay={overlay}
        />
      </TestComponent>,
    )

    expect(container).toMatchSnapshot()
  })

  test('renders with overlay false', () => {
    const overlay = false
    const { container } = render(
      <TestComponent overlay={false}>
        <SimpleHeroBanner
          title="Full width page banner"
          subTitle="Image or video background"
          image={{
            src: '/assets/images/common/placeholder_1600x480.png',
            alt: 'The placeholder image.',
          }}
          menuLinks={[]}
          overlay={overlay}
        />
      </TestComponent>,
    )

    expect(container).toMatchSnapshot()
  })
})
