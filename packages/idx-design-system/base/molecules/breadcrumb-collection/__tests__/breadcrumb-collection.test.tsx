import { BreadcrumbCollection } from '@/base/molecules/breadcrumb-collection/breadcrumb-collection'
import { renderJSON } from 'test-utils'
import { MatchMediaMock } from 'match-media-mock'

interface MockWindow extends Window {
  matchMedia: MatchMediaMock
}
;(window as unknown as MockWindow).matchMedia.setConfig({
  type: 'screen',
  width: 1200,
})

describe('Breadcrumb Items (light)', () => {
  const breadcrumbs = [
    { title: 'Breadcrumb 1', href: '/' },
    { title: 'Breadcrumb 2', href: '/' },
    { title: 'Breadcrumb 3', href: '/' },
    { title: 'Breadcrumb 4', href: '/' },
    { title: 'Breadcrumb 5', href: '' },
  ]

  test('renders links', () => {
    const json = renderJSON(<BreadcrumbCollection breadcrumbs={breadcrumbs} />)
    expect(json).toMatchSnapshot()
  })

  test('renders empty links', () => {
    const json = renderJSON(<BreadcrumbCollection />)
    expect(json).toMatchSnapshot()
  })

  test('render (mobile))', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 400,
    })
    const json = renderJSON(<BreadcrumbCollection breadcrumbs={breadcrumbs} />)
    expect(json.children[0].props.className).toContain(
      'breadcrumb-collection-mobile',
    )
  })
})

describe('Breadcrumb Items (dark)', () => {
  const breadcrumbs = [
    { title: 'Breadcrumb 1', href: '/' },
    { title: 'Breadcrumb 2', href: '/' },
    { title: 'Breadcrumb 3', href: '/' },
    { title: 'Breadcrumb 4', href: '/' },
    { title: 'Breadcrumb 5', href: '' },
  ]

  test('renders links', () => {
    const json = renderJSON(
      <BreadcrumbCollection mode="dark" breadcrumbs={breadcrumbs} />,
    )
    expect(json).toMatchSnapshot()
  })

  test('renders empty links', () => {
    const json = renderJSON(<BreadcrumbCollection mode="dark" />)
    expect(json).toMatchSnapshot()
  })

  test('render (mobile))', () => {
    ;(window as unknown as MockWindow).matchMedia.setConfig({
      type: 'screen',
      width: 400,
    })
    const json = renderJSON(
      <BreadcrumbCollection mode="dark" breadcrumbs={breadcrumbs} />,
    )
    expect(json.children[0].props.className).toContain(
      'breadcrumb-collection-mobile',
    )
  })
})
