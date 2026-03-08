import { Icon } from '@/base/atoms/icons/icons'
import { NavigationCollection } from '@/base/molecules/navigation-collection/navigation-collection'
import { NavigationItem } from '@/base/molecules/navigation-items/navigation-items'
import { Logo } from '@/base/molecules/logo/logo'
import { Flex } from '@/base/atoms/grid/flex'
import { Div } from '@/base/atoms/grid/div'
import { ActionButton, BackButton } from '@/base/molecules/buttons/buttons'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useResponsiveValue } from '@theme-ui/match-media'
import { UrlTargetType } from '@/base/atoms/interactive-typography/interactive-typography'
import { ThemeUIStyleObject } from 'theme-ui'
import theme from '@/theme/theme'
import { Search, SearchResults } from '@/base/molecules/search/search'

export type MenuLinksType = {
  url: string
  title: string
  target?: UrlTargetType
  children?: MenuLinksType[]
}

export const HeaderSimple = ({
  menuLinks = [],
  logoAlt = '',
  search = false,
  overlay = false,
  position = 'right',
  styles = {},
  transitions = true,
  searchFetchFunction,
}: {
  menuLinks?: MenuLinksType[]
  logoAlt?: string
  search?: boolean
  overlay?: boolean
  position?: string
  styles?: ThemeUIStyleObject
  // For design styleguide page we will not make when moving.
  transitions?: boolean
  searchFetchFunction?: (input: string) => Promise<SearchResults>
}) => {
  const [mobileMenuOpened, toggleMobileMenu] = useState<boolean>(false)
  const [searchOpened, toggleSearch] = useState<boolean>(false)
  const [isMobile, logoHeight, logoWidth] = useResponsiveValue(
    [
      [true, 40, 56],
      [true, 40, 88],
      [false, 80, 176],
    ],
    { defaultIndex: 2 },
  )
  function mobileMenuIconClick() {
    toggleMobileMenu(!mobileMenuOpened)
  }

  const headerStyles: ThemeUIStyleObject = {
    ...styles,
  }
  // Transitions.
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const headerHeight = useResponsiveValue(
    overlay
      ? theme.headers.simple.overlay.maxHeight
      : theme.headers.simple.maxHeight,
    { defaultIndex: 2 },
  )
  const handleScroll = () => {
    const scroll = window.scrollY

    const shouldBeVisible =
      scroll < Number(headerHeight.replace('px', '')) / 2 ||
      scroll < lastScrollY
    setLastScrollY(scroll)
    if (shouldBeVisible === isVisible) return
    setIsVisible(shouldBeVisible)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isVisible, handleScroll])

  return (
    <header
      sx={{
        // Reserve space for header.
        minHeight: headerHeight,
        position: 'relative',
        ...headerStyles,
      }}
    >
      <Div
        variant={`headers.${overlay ? 'simple.overlay' : 'simple'}`}
        styles={
          transitions
            ? {
                top: isVisible ? 0 : '-' + headerHeight,
                position: 'fixed',
                background:
                  lastScrollY < Number(headerHeight.replace('px', '')) / 2
                    ? null
                    : overlay
                    ? theme.headers.simple.overlay.scrollBackground
                    : theme.headers.simple.scrollBackground,
              }
            : { position: 'relative', zIndex: 499 }
        }
      >
        <Flex className={'header-wrapper-flex'}>
          <Div
            styles={{
              textAlign: ['center', 'left'],
            }}
          >
            {mobileMenuOpened && isMobile ? (
              <BackButton
                variant={overlay ? 'text-link-dark' : 'text-link'}
                onClick={() => mobileMenuIconClick()}
              >
                Back
              </BackButton>
            ) : (
              <Link href={'/'}>
                <Logo
                  alt={logoAlt}
                  height={logoHeight}
                  width={logoWidth}
                  mode={overlay ? 'light' : 'dark'}
                />
              </Link>
            )}
          </Div>
          <Div
            className={'header-navigation'}
            styles={{
              textAlign: ['center', 'right'],
            }}
          >
            <Flex className={'header-navigation-flex'}>
              {!mobileMenuOpened && !isMobile && menuLinks.length > 0 && (
                <Div className={'header-navigation-position'}>
                  <NavigationCollection
                    className={`level-1 header-navigation-position-${position}`}
                  >
                    {menuLinks.map((link, count) => {
                      if (count >= 8) {
                        return null
                      }
                      return (
                        <Div
                          key={`menu-level-1-${count}`}
                          className={'navigation-item'}
                        >
                          <NavigationItem
                            href={link.url}
                            mode={overlay ? 'dark' : 'light'}
                            target={link.target ?? '_self'}
                          >
                            {link.title}
                          </NavigationItem>
                          {link.children && (
                            <Div
                              key={`menu-level-2-${count}`}
                              className={'level-2'}
                            >
                              {link.children.map((link, count) => {
                                return (
                                  <Flex key={`header-nav-links-2-${count}`}>
                                    <NavigationItem
                                      href={link.url}
                                      mode={'dark'}
                                      target={link.target ?? '_self'}
                                    >
                                      <Flex>
                                        {link.title}
                                        {link.children && (
                                          <Icon
                                            name="chevron_right"
                                            mode="light"
                                            height={24}
                                            width={24}
                                          />
                                        )}
                                      </Flex>
                                    </NavigationItem>
                                    {link.children && (
                                      <Flex className={'level-3'}>
                                        {link.children.map((link, count) => {
                                          return (
                                            <NavigationItem
                                              key={`header-nav-links-2-${count}`}
                                              href={link.url}
                                              mode={'dark'}
                                              target={(link.target ??= '_self')}
                                            >
                                              {link.title}
                                            </NavigationItem>
                                          )
                                        })}
                                      </Flex>
                                    )}
                                  </Flex>
                                )
                              })}
                            </Div>
                          )}
                        </Div>
                      )
                    })}
                  </NavigationCollection>
                </Div>
              )}
              {search && (
                <Div
                  variant={
                    overlay
                      ? 'headers.simple.overlay.searchStyles'
                      : 'headers.simple.searchStyles'
                  }
                >
                  <ActionButton
                    title={'Open search'}
                    onClick={() => {
                      toggleSearch(!searchOpened)
                    }}
                  >
                    <Icon
                      name="search"
                      mode={overlay ? 'light' : 'dark'}
                      height={20}
                      width={20}
                    />
                  </ActionButton>
                </Div>
              )}

              {isMobile && (
                <Div>
                  <ActionButton
                    title={mobileMenuOpened ? 'Close menu' : 'Open menu'}
                    onClick={() => mobileMenuIconClick()}
                  >
                    <Icon
                      name={mobileMenuOpened ? 'close' : 'menu'}
                      mode={overlay ? 'light' : 'dark'}
                      height={20}
                      width={20}
                    />
                  </ActionButton>
                </Div>
              )}
            </Flex>
          </Div>
        </Flex>
      </Div>
      {searchOpened && (
        <Search
          closeCallback={() => {
            toggleSearch(false)
          }}
          fetchFunction={searchFetchFunction}
        />
      )}
    </header>
  )
}
