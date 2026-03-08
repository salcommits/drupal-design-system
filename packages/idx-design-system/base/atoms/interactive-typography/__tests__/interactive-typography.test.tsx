import { renderJSON } from 'test-utils'
import {
  Link,
  BreadcrumbActive,
  BreadcrumbDefault,
  NavigationL,
  NavigationM,
  NavigationS,
  Tag,
} from '@/base/atoms/interactive-typography/interactive-typography'

describe('Link Component', () => {
  test('renders correctly', () => {
    const json = renderJSON(
      <Link href="/path" text="Example Link" active={false} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders classname correctly', () => {
    const json = renderJSON(
      <Link href="/path" text="Example Link" className="test" />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with styles prop applies styles', () => {
    const json = renderJSON(
      <Link href="/path" text="Active Link" styles={{ color: 'base.5' }} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with active class when active prop is true', () => {
    const json = renderJSON(
      <Link href="/path" text="Active Link" active={true} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with active and variant classes when active prop is true and variant is set', () => {
    const json = renderJSON(
      <Link
        href="/path"
        text="Active Link"
        active={true}
        variant="custom"
        className="test"
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with active class when active prop is true with onClick', () => {
    const json = renderJSON(
      <Link href="#" onClick={() => {}} text="Active Link" active={true} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with active and variant classes when active prop is true and variant is set with onClick', () => {
    const json = renderJSON(
      <Link
        href="#"
        onClick={() => {}}
        text="Active Link"
        active={true}
        variant="custom"
        className="test"
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders with classes when onClick and not active', () => {
    const json = renderJSON(
      <Link
        href="#"
        onClick={() => {}}
        text="Active Link"
        variant="custom"
        className="test"
      />,
    )
    expect(json).toMatchSnapshot()
  })

  test('applies the correct variant style', () => {
    const json = renderJSON(
      <Link href="/path" text="Styled Link" variant="custom" />,
    )
    expect(json).toMatchSnapshot()
  })

  test('applies target', () => {
    const json = renderJSON(<Link href="/path" text="test" target="_blank" />)
    expect(json).toMatchSnapshot()
  })
})

describe('BreadcrumbActive', () => {
  test('renders', () => {
    const json = renderJSON(<BreadcrumbActive text={'Test'} />)
    expect(json).toMatchSnapshot()
  })
  test("doesn't render if null", () => {
    const json = renderJSON(<BreadcrumbActive text={null} />)
    expect(json).toBeNull()
  })
  test('renders classname', () => {
    const json = renderJSON(<BreadcrumbActive text={'Test'} className="test" />)
    expect(json).toMatchSnapshot()
  })
  test('displays link', () => {
    const json = renderJSON(<BreadcrumbActive text={'Test'} href="/test" />)
    expect(json).toMatchSnapshot()
  })
  test('accepts an ID value', () => {
    const json = renderJSON(<BreadcrumbActive id="test-123" text={'Test'} />)
    expect(json.props.id).toBe('test-123')
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(
      <BreadcrumbActive styles={{ bg: 'primary.1' }} text={'Test'} />,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('color passes through as expected', () => {
    const json = renderJSON(
      <BreadcrumbActive
        styles={{ color: 'primary.1' }}
        color="primary.2"
        text={'Test'}
      />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
  })
})
describe('BreadcrumbDefault', () => {
  test('renders', () => {
    const json = renderJSON(<BreadcrumbDefault text={'Test'} />)
    expect(json).toMatchSnapshot()
  })
  test("doesn't render if null", () => {
    const json = renderJSON(<BreadcrumbDefault text={null} />)
    expect(json).toBeNull()
  })
  test('renders classname', () => {
    const json = renderJSON(
      <BreadcrumbDefault text={'Test'} className="test" />,
    )
    expect(json).toMatchSnapshot()
  })
  test('displays link', () => {
    const json = renderJSON(<BreadcrumbDefault text={'Test'} href="/test" />)
    expect(json).toMatchSnapshot()
  })
  test('accepts an ID value', () => {
    const json = renderJSON(<BreadcrumbDefault id="test-123" text={'Test'} />)
    expect(json.props.id).toBe('test-123')
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(
      <BreadcrumbDefault styles={{ bg: 'primary.1' }} text={'Test'} />,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('color passes through as expected', () => {
    const json = renderJSON(
      <BreadcrumbDefault
        styles={{ color: 'primary.1' }}
        color="primary.2"
        text={'Test'}
      />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
  })
})

describe('NavigationL', () => {
  test('renders', () => {
    const json = renderJSON(<NavigationL text={'Test'} />)
    expect(json).toMatchSnapshot()
  })
  test("doesn't render if null", () => {
    const json = renderJSON(<NavigationL text={null} />)
    expect(json).toBeNull()
  })
  test('renders classname', () => {
    const json = renderJSON(<NavigationL text={'Test'} className="test" />)
    expect(json).toMatchSnapshot()
  })
  test('displays link', () => {
    const json = renderJSON(<NavigationL text={'Test'} href="/test" />)
    expect(json).toMatchSnapshot()
  })
  test('accepts an ID value', () => {
    const json = renderJSON(<NavigationL id="test-123" text={'Test'} />)
    expect(json.props.id).toBe('test-123')
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(
      <NavigationL styles={{ bg: 'primary.1' }} text={'Test'} />,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('color passes through as expected', () => {
    const json = renderJSON(
      <NavigationL
        styles={{ color: 'primary.1' }}
        color="primary.2"
        text={'Test'}
      />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
  })
})
describe('NavigationM', () => {
  test('renders', () => {
    const json = renderJSON(<NavigationM text={'Test'} />)
    expect(json).toMatchSnapshot()
  })
  test("doesn't render if null", () => {
    const json = renderJSON(<NavigationM text={null} />)
    expect(json).toBeNull()
  })
  test('renders classname', () => {
    const json = renderJSON(<NavigationM text={'Test'} className="test" />)
    expect(json).toMatchSnapshot()
  })
  test('displays link', () => {
    const json = renderJSON(<NavigationM text={'Test'} href="/test" />)
    expect(json).toMatchSnapshot()
  })
  test('accepts an ID value', () => {
    const json = renderJSON(<NavigationM id="test-123" text={'Test'} />)
    expect(json.props.id).toBe('test-123')
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(
      <NavigationM styles={{ bg: 'primary.1' }} text={'Test'} />,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('color passes through as expected', () => {
    const json = renderJSON(
      <NavigationM
        styles={{ color: 'primary.1' }}
        color="primary.2"
        text={'Test'}
      />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
  })
})
describe('NavigationS', () => {
  test('renders', () => {
    const json = renderJSON(<NavigationS text={'Test'} />)
    expect(json).toMatchSnapshot()
  })
  test("doesn't render if null", () => {
    const json = renderJSON(<NavigationS text={null} />)
    expect(json).toBeNull()
  })
  test('renders classname', () => {
    const json = renderJSON(<NavigationS text={'Test'} className="test" />)
    expect(json).toMatchSnapshot()
  })
  test('displays link', () => {
    const json = renderJSON(<NavigationS text={'Test'} href="/test" />)
    expect(json).toMatchSnapshot()
  })
  test('accepts an ID value', () => {
    const json = renderJSON(<NavigationS id="test-123" text={'Test'} />)
    expect(json.props.id).toBe('test-123')
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(
      <NavigationS styles={{ bg: 'primary.1' }} text={'Test'} />,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('color passes through as expected', () => {
    const json = renderJSON(
      <NavigationS
        styles={{ color: 'primary.1' }}
        color="primary.2"
        text={'Test'}
      />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
  })
})

describe('Tag', () => {
  test('renders', () => {
    const json = renderJSON(<Tag text={'Test'} />)
    expect(json).toMatchSnapshot()
  })
  test("doesn't render if null", () => {
    const json = renderJSON(<Tag text={null} />)
    expect(json).toBeNull()
  })
  test('renders classname', () => {
    const json = renderJSON(<Tag text={'Test'} className="test" />)
    expect(json).toMatchSnapshot()
  })
  test('displays link', () => {
    const json = renderJSON(<Tag text={'Test'} href="/test" />)
    expect(json).toMatchSnapshot()
  })
  test('accepts an ID value', () => {
    const json = renderJSON(<Tag id="test-123" text={'Test'} />)
    expect(json.props.id).toBe('test-123')
  })
  test('styles passes through as expected', () => {
    const json = renderJSON(<Tag styles={{ bg: 'primary.1' }} text={'Test'} />)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-primary-1)',
    )
  })
  test('color passes through as expected', () => {
    const json = renderJSON(
      <Tag styles={{ color: 'primary.1' }} color="primary.2" text={'Test'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
  })
})
