import { Link as TUILink, ThemeUIStyleObject } from 'theme-ui'
import NextLink from 'next/link'
import { MouseEventHandler, ReactNode } from 'react'
import { ActionButton } from '@/base/molecules/buttons/buttons'

export type UrlTargetType = '_self' | '_blank'

type LinkPropsType = {
  onClick?: MouseEventHandler | undefined
  href?: string
  text: ReactNode
  id?: string
  color?: string
  className?: string
  active?: boolean
  variant?: string
  styles?: ThemeUIStyleObject
  target?: UrlTargetType
  title?: string
}

export const Link = ({
  href,
  text,
  id,
  active = false,
  variant,
  className = '',
  target = '_self',
  onClick = undefined,
  title = '',
  styles = {},
}: LinkPropsType) => {
  return (
    <NextLink
      {...(onClick ? { scroll: false } : { legacyBehavior: true })}
      href={href}
      target={target}
      passHref
    >
      {onClick ? (
        <ActionButton
          title={title}
          onClick={onClick}
          variant={variant}
          styles={styles}
          className={
            active
              ? `active link-button${className && ` ${className}`}`
              : `link-button${className && ` ${className}`}`
          }
        >
          {text}
        </ActionButton>
      ) : (
        <TUILink
          id={id}
          sx={styles}
          variant={variant}
          className={
            active
              ? `active link${variant ? '-' : ''}${
                  variant !== undefined ? variant.replaceAll('.', '-') : ''
                }${className && ` ${className}`}`
              : `link${variant ? '-' : ''}${
                  variant !== undefined ? variant.replaceAll('.', '-') : ''
                }${className && ` ${className}`}`
          }
        >
          {text}
        </TUILink>
      )}
    </NextLink>
  )
}

export const Tag = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  variant,
  href = '#',
  text,
}: LinkPropsType) => {
  if (text == undefined) {
    return null
  }
  return (
    <Link
      {...(id ? { id: id } : {})}
      variant={variant ? variant : `tag.default`}
      styles={{ ...styles, color: color }}
      className={className}
      text={text}
      href={href}
    />
  )
}

export const NavigationL = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  href = '#',
  text,
}: LinkPropsType) => {
  if (text == undefined) {
    return null
  }
  return (
    <Link
      {...(id ? { id: id } : {})}
      variant={`navigation.l`}
      styles={{ ...styles, color: color }}
      className={className}
      text={text}
      href={href}
    />
  )
}
export const NavigationM = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  href = '#',
  text,
}: LinkPropsType) => {
  if (text == undefined) {
    return null
  }
  return (
    <Link
      {...(id ? { id: id } : {})}
      variant={`navigation.m`}
      styles={{ ...styles, color: color }}
      className={className}
      text={text}
      href={href}
    />
  )
}
export const NavigationS = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  href = '#',
  text,
}: LinkPropsType) => {
  if (text == undefined) {
    return null
  }
  return (
    <Link
      {...(id ? { id: id } : {})}
      variant={`navigation.s`}
      styles={{ ...styles, color: color }}
      className={className}
      text={text}
      href={href}
    />
  )
}

export const BreadcrumbDefault = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  href = '#',
  text,
}: LinkPropsType) => {
  if (text == undefined) {
    return null
  }
  return (
    <Link
      {...(id ? { id: id } : {})}
      variant={`breadcrumb.default`}
      styles={{ ...styles, color: color }}
      className={className}
      text={text}
      href={href}
    />
  )
}

export const BreadcrumbActive = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  href = '#',
  text,
}: LinkPropsType) => {
  if (text == undefined) {
    return null
  }
  return (
    <Link
      {...(id ? { id: id } : {})}
      variant={`breadcrumb.active`}
      styles={{ ...styles, color: color }}
      className={className}
      text={text}
      href={href}
    />
  )
}
