import { renderJSON } from 'test-utils'
import { FooterNavigation } from '@/base/molecules/footer-navigation/footer-navigation'

describe('FooterNavigation', () => {
  test('renders', () => {
    const json = renderJSON(
      <FooterNavigation menuLinks={createFooterNavLinks(4)} />,
    )
    expect(json).toMatchSnapshot()
  })
  test('renders without links', () => {
    const json = renderJSON(<FooterNavigation />)
    expect(json).toMatchSnapshot()
  })
  test('renders with styles', () => {
    const json = renderJSON(
      <FooterNavigation
        styles={{ justifyContent: 'flex-end' }}
        menuLinks={createFooterNavLinks(0)}
      />,
    )
    expect(json).toMatchSnapshot()
  })
})

export const createFooterNavLinks = (countLinks: number = 0) => {
  const titles = [
    'Privacy Policy',
    'Sitemap',
    'Cookie Policy',
    'Modern Slavery Statement',
    'Accessibility',
  ]

  const links = []
  for (let i = 0; i < countLinks; i++) {
    if (i % 2) {
      links.push({
        url: '#',
        title: titles[i],
        target: '_blank',
      })
    } else {
      links.push({
        url: '#',
        title: titles[i],
      })
    }
  }
  return links
}
