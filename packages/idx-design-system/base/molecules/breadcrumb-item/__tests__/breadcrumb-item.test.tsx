import { BreadcrumbItem } from '@/base/molecules/breadcrumb-item/breadcrumb-item'
import { renderJSON } from 'test-utils'

describe('Breadcrumb Item (light)', () => {
  test('renders active state (no link)', () => {
    const json = renderJSON(<BreadcrumbItem title="Breadcrumb 1" />)
    expect(json).toMatchSnapshot()
  })
  test('renders link as expected', () => {
    const json = renderJSON(
      <BreadcrumbItem href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toMatchSnapshot()
  })
  test('Truncates at 40 characters', () => {
    const json = renderJSON(
      <BreadcrumbItem title={'TestingTestingTestingTestingTestingTesting'} />,
    )
    expect(json.children[0]).toBe('TestingTestingTestingTestingTestingTe...')
  })
  test('has correct css for active, light mode', () => {
    const json = renderJSON(<BreadcrumbItem title={'Breadcrumb 1'} />)
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-1)')
  })
  test('has correct css for link, light mode', () => {
    const json = renderJSON(
      <BreadcrumbItem href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-2)')
  })
  test('has correct css for link, light mode, hover', () => {
    const json = renderJSON(
      <BreadcrumbItem href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-1)', {
      target: ':hover',
    })
  })
  test('has correct css for link, light mode, focus', () => {
    const json = renderJSON(
      <BreadcrumbItem href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-2)', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-1)',
      {
        target: ':focus',
      },
    )
  })
})

describe('Breadcrumb Item (dark)', () => {
  test('renders active state (no link)', () => {
    const json = renderJSON(
      <BreadcrumbItem mode="dark" title={'Breadcrumb 1'} />,
    )
    expect(json).toMatchSnapshot()
  })
  test('renders link as expected', () => {
    const json = renderJSON(
      <BreadcrumbItem mode="dark" href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toMatchSnapshot()
  })
  test('Truncates at 40 characters', () => {
    const json = renderJSON(
      <BreadcrumbItem
        mode="dark"
        title={'TestingTestingTestingTestingTestingTesting'}
      />,
    )
    expect(json.children[0]).toBe('TestingTestingTestingTestingTestingTe...')
  })
  test('has correct css for active, light mode', () => {
    const json = renderJSON(
      <BreadcrumbItem mode="dark" title={'Breadcrumb 1'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)')
  })
  test('has correct css for link, light mode', () => {
    const json = renderJSON(
      <BreadcrumbItem mode="dark" href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-3)')
  })
  test('has correct css for link, light mode, hover', () => {
    const json = renderJSON(
      <BreadcrumbItem mode="dark" href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)', {
      target: ':hover',
    })
  })
  test('has correct css for link, light mode, focus', () => {
    const json = renderJSON(
      <BreadcrumbItem mode="dark" href="test" title={'Breadcrumb 1'} />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-3)', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: ':focus',
      },
    )
  })
})
