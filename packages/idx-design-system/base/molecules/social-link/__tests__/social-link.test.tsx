import { renderJSON } from 'test-utils'
import { SocialLink } from '@/base/molecules/social-link/social-link'
import { defaultIcons } from '@/base/atoms/icons/icons'

describe('Social Links', () => {
  test('renders', () => {
    const json = renderJSON(<SocialLink url="#" icon="brand_facebook" />)
    expect(json).toMatchSnapshot()
  })
})

export const createSocialLinks = (countSocialLinks: number = 0) => {
  const socialIcons = defaultIcons.filter((icon) => icon.includes('brand'))

  const socialLinks = []
  for (let i = 0; i < countSocialLinks; i++) {
    socialLinks.push({
      url: '#',
      icon: socialIcons[i],
    })
  }

  return socialLinks
}
