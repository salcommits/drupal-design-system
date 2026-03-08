import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { Icon } from '@/base/atoms/icons/icons'
import { Button as TUIButton } from '@theme-ui/components'
import React, { ReactNode, MouseEventHandler } from 'react'
import NextLink from 'next/link'
import { ThemeUIStyleObject } from 'theme-ui'
import { ButtonLabel } from '@/base/atoms/typography/typography'

type ButtonPropsType = {
  variant?: string
  iconLeft?: string
  iconRight?: string
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
  value?: string | ReadonlyArray<string> | number | undefined
  href?: string | undefined
}

export const Button = ({
  variant = 'primary',
  href = undefined,
  iconLeft,
  iconRight,
  onClick,
  value,
  children,
}: ButtonPropsType) => {
  const mode = variant.includes('dark') ? 'dark' : 'light'

  let iconMode: ColorModesType = 'light'

  if (!variant.includes('primary')) {
    iconMode = mode === 'light' ? 'dark' : 'light'
  } else {
    iconMode = mode
  }
  const output = (
    <TUIButton
      as={href && !onClick ? 'div' : 'button'}
      variant={variant}
      onClick={onClick}
      value={value}
    >
      {iconLeft ? (
        <Icon
          mode={iconMode}
          name={iconLeft}
          width={20}
          height={20}
          styles={{ pr: 'xsmall1', display: 'inline-flex' }}
        />
      ) : null}
      {children && <ButtonLabel>{children}</ButtonLabel>}
      {iconRight ? (
        <Icon
          mode={iconMode}
          name={iconRight}
          width={20}
          height={20}
          styles={{ pl: 'xsmall1', display: 'inline-flex' }}
        />
      ) : null}
    </TUIButton>
  )
  if (href && !onClick) {
    return (
      <NextLink href={href} style={{ display: 'inline-block' }}>
        {output}
      </NextLink>
    )
  } else {
    return output
  }
}

type PredefinedButtonPropsType = {
  variant?:
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'text-link'
    | 'primary-dark'
    | 'secondary-dark'
    | 'tertiary-dark'
    | 'text-link-dark'
  children?: ReactNode
  href?: string | undefined
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
}

export const ActionButton = ({
  onClick,
  children,
  title,
  styles = {},
  variant = undefined,
  className = undefined,
}: {
  title: string
  children: ReactNode
  onClick?: MouseEventHandler | undefined
  styles?: ThemeUIStyleObject
  variant?: string
  className?: string
}) => {
  return (
    <TUIButton
      title={title}
      variant={variant ? variant : 'action'}
      onClick={onClick}
      sx={styles}
      className={className}
    >
      {children}
    </TUIButton>
  )
}

export const SimpleLinkButton = ({
  variant = 'primary',
  href = undefined,
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button
      variant={variant}
      href={href}
      onClick={onClick}
      iconRight="chevron_right"
    >
      {children}
    </Button>
  )
}

export const DownloadButton = ({
  variant = 'primary',
  href = undefined,
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button
      variant={variant}
      href={href}
      onClick={onClick}
      iconLeft="arrow_in_down"
    >
      {children}
    </Button>
  )
}

export const BackButton = ({
  variant = 'primary',
  href = undefined,
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button
      variant={variant}
      href={href}
      onClick={onClick}
      iconLeft="chevron_left"
    >
      {children}
    </Button>
  )
}

export const PlayButton = ({
  variant = 'primary',
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button variant={variant} onClick={onClick} iconLeft="play">
      {children}
    </Button>
  )
}

export const NextButton = ({
  variant = 'primary',
  href = undefined,
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button
      variant={variant}
      href={href}
      onClick={onClick}
      iconRight="chevron_right"
    >
      {children}
    </Button>
  )
}

export const LoadMoreButton = ({
  variant = 'primary',
  href = undefined,
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button variant={variant} href={href} onClick={onClick} iconRight="add">
      {children}
    </Button>
  )
}

export const CloseButton = ({
  variant = 'primary',
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button variant={variant} onClick={onClick} iconRight="close">
      {children}
    </Button>
  )
}

export const SearchButton = ({
  variant = 'primary',
  href = undefined,
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button variant={variant} href={href} onClick={onClick} iconRight="search">
      {children}
    </Button>
  )
}

export const CopyLinkButton = ({
  variant = 'primary',
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button variant={variant} onClick={onClick} iconRight="link">
      {children}
    </Button>
  )
}

export const PauseButton = ({
  variant = 'primary',
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button variant={variant} onClick={onClick} iconRight="pause">
      {children}
    </Button>
  )
}

export const SubmitButton = ({
  variant = 'primary',
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button variant={variant} onClick={onClick}>
      {children}
    </Button>
  )
}

export const TextLink = ({
  mode = 'light',
  children,
  onClick,
  href = undefined,
}: {
  mode?: 'light' | 'dark'
  children?: ReactNode
  href?: string | undefined
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined
}) => {
  return (
    <Button
      variant={mode === 'dark' ? 'text-link-dark' : 'text-link'}
      href={href}
      onClick={onClick}
      iconRight="chevron_right"
    >
      {children}
    </Button>
  )
}

export const ExternalLinkButton = ({
  variant = 'primary',
  href = undefined,
  children,
  onClick,
}: PredefinedButtonPropsType) => {
  return (
    <Button
      variant={variant}
      href={href}
      onClick={onClick}
      iconRight="arrow_up_right"
    >
      {children}
    </Button>
  )
}

export const standardButtons = {
  SimpleLinkButton: {
    label: 'Simple Link',
    component: SimpleLinkButton,
  },
  DownloadButton: {
    label: 'Download',
    component: DownloadButton,
  },
  PlayButton: {
    label: 'Play',
    component: PlayButton,
  },
  ExternalLinkButton: {
    label: 'External Link',
    component: ExternalLinkButton,
  },
}

export const componentButtons = {
  BackButton: {
    label: 'Back',
    component: BackButton,
  },
  NextButton: {
    label: 'Next',
    component: NextButton,
  },
  LoadMoreButton: {
    label: 'Load More',
    component: LoadMoreButton,
  },
  CloseButton: {
    label: 'Close',
    component: CloseButton,
  },
  SearchButton: {
    label: 'Search',
    component: SearchButton,
  },
  CopyLinkButton: {
    label: 'Copy Link',
    component: CopyLinkButton,
  },
  PauseButton: {
    label: 'Pause',
    component: PauseButton,
  },
  SubmitButton: {
    label: 'Submit',
    component: SubmitButton,
  },
}

export const buttonsVariants = [
  'primary',
  'secondary',
  'tertiary',
  'text-link',
  'primary-dark',
  'secondary-dark',
  'tertiary-dark',
  'text-link-dark',
]
