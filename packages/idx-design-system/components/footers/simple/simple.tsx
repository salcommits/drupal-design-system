import { Flex } from '@/base/atoms/grid/flex'
import { Div } from '@/base/atoms/grid/div'
import { MenuLinksType } from '@/base/molecules/header/header'
import { Copyright } from '@/base/molecules/copyright/copyright'
import { FooterNavigation } from '@/base/molecules/footer-navigation/footer-navigation'
import {
  SocialLink,
  socialLinkType,
} from '@/base/molecules/social-link/social-link'

export const FooterSimple = ({
  menuLinks = [],
  copyright = '',
  socialLinks = [],
}: {
  menuLinks?: MenuLinksType[]
  socialLinks?: socialLinkType[]
  copyright?: string
}) => {
  return (
    <footer>
      <Div variant={'footer.simple'}>
        <Flex>
          {copyright.length > 0 && <Copyright>{copyright}</Copyright>}
          {menuLinks.length > 0 && <FooterNavigation menuLinks={menuLinks} />}
          {socialLinks.length > 0 && (
            <Flex className="social-links">
              {socialLinks.map((link, index) => (
                <SocialLink key={index} url={link.url} icon={link.icon} />
              ))}
            </Flex>
          )}
        </Flex>
      </Div>
    </footer>
  )
}
