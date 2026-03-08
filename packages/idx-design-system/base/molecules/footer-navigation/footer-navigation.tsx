import { Div } from '@/base/atoms/grid/div'
import { FooterNavigationItem } from '@/base/molecules/footer-navigation-items/footer-navigation-items'
import { MenuLinksType } from '@/base/molecules/header/header'
import { Flex } from 'theme-ui'
import { ThemeUIStyleObject } from '@theme-ui/css'

export const FooterNavigation = ({
  menuLinks = [],
  styles = {},
}: {
  menuLinks?: MenuLinksType[]
  styles?: ThemeUIStyleObject
  className?: string
}) => {
  return (
    <Flex sx={styles} variant={'footer-navigation.base'}>
      {menuLinks.map((link, count) => {
        return (
          <Div key={`menu-${count}`}>
            <FooterNavigationItem
              href={link.url}
              target={link.target ?? '_self'}
            >
              {link.title}
            </FooterNavigationItem>
          </Div>
        )
      })}
    </Flex>
  )
}
