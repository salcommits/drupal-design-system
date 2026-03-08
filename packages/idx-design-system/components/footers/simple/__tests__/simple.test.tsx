import { renderJSON } from 'test-utils'
import { render, screen } from '@testing-library/react'
import { FooterSimple } from '@/components/footers/simple/simple'
import { createSocialLinks } from '@/base/molecules/social-link/__tests__/social-link.test'
import { createFooterNavLinks } from '@/base/molecules/footer-navigation/__tests__/footer-navigation.test'

describe('Footer (simple)', () => {
  test('renders', () => {
    const json = renderJSON(createFooterSimple(true, 5, 5))
    expect(json).toMatchSnapshot()
  })
  test('renders without nothing', () => {
    const json = renderJSON(<FooterSimple />)
    expect(json).toMatchSnapshot()
  })
  test('renders only copyright', () => {
    const json = renderJSON(createFooterSimple(true))
    expect(json).toMatchSnapshot()
  })
  test('renders copyright and menu', () => {
    const json = renderJSON(createFooterSimple(true, 5))
    expect(json).toMatchSnapshot()
  })
  test('renders copyright and social', () => {
    const json = renderJSON(createFooterSimple(true, 0, 5))
    expect(json).toMatchSnapshot()
  })
  test('Has correct number of links', () => {
    const json = renderJSON(createFooterSimple(true, 5, 5))
    const links = json.children[0].children[0].children[1]
    expect(links.children).toHaveLength(5)
  })
  test('Has correct number of social icons', () => {
    const json = renderJSON(createFooterSimple(true, 5, 5))
    const links = json.children[0].children[0].children[2]
    expect(links.children).toHaveLength(5)
  })
  test('Has copyright', () => {
    render(createFooterSimple(true, 5, 5))
    expect(screen.getByText('© 2024 Copyright Company')).toBeInTheDocument()
  })
})

/**
 * Creates a Footer for the test.
 *
 */
function createFooterSimple(
  copyright: boolean = false,
  countLinks: number = 0,
  countSocialLinks: number = 0,
) {
  return (
    <FooterSimple
      copyright={copyright ? 'Copyright Company' : ''}
      menuLinks={createFooterNavLinks(countLinks)}
      socialLinks={createSocialLinks(countSocialLinks)}
    />
  )
}
