import { ReactNode } from 'react'
import { Heading, Paragraph, Text, ThemeUIStyleObject } from 'theme-ui'

interface TypographyPropsType {
  id?: string
  styles?: ThemeUIStyleObject
  color?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  className?: string
  variant?: string
  children: ReactNode | string
}

export type DynamicTitleHeadingType = 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
export type DynamicQuoteVariantType = 'l' | 'm'
export type DynamicTextSizeType = 'l' | 'm' | 's'
export type DynamicTextStyleVariationType = 'display' | 'headline'
export type DynamicHeadingStyleType = {
  size: DynamicTextSizeType
  level: DynamicTitleHeadingType
}
export type DynamicHeadingTitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export const DisplayL = ({
  id = '',
  styles = {},
  color = '',
  as = 'h1',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={as}
      className={`display-l${className && ` ${className}`}`}
      variant={`display.l`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const DisplayM = ({
  id = '',
  styles = {},
  color = '',
  as = 'h2',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={as}
      className={`display-m${className && ` ${className}`}`}
      variant={`display.m`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const DisplayS = ({
  id = '',
  styles = {},
  color = '',
  as = 'h3',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={as}
      className={`display-s${className && ` ${className}`}`}
      variant={`display.s`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const HeadlineL = ({
  id = '',
  styles = {},
  color = '',
  as = 'h4',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={as}
      className={`headline-s${className && ` ${className}`}`}
      variant={`headline.s`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const HeadlineM = ({
  id = '',
  styles = {},
  color = '',
  as = 'h5',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={as}
      className={`healine-m${className && ` ${className}`}`}
      variant={`headline.m`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const HeadlineS = ({
  id = '',
  styles = {},
  color = '',
  as = 'h6',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={as}
      className={`headline-s${className && ` ${className}`}`}
      variant={`headline.s`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const DynamicDisplay = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  heading = 'h2',
  size = 'l',
  children,
}: TypographyPropsType & { heading?: DynamicTitleHeadingType } & {
  size?: DynamicTextSizeType
}) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={heading}
      className={`dynamic-heading dynamic-display display-${size}${
        className && ` ${className}`
      }`}
      variant={`display.${size}`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const DynamicHeadline = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  heading = 'h5',
  size = 'l',
  children,
}: TypographyPropsType & { heading?: DynamicTitleHeadingType } & {
  size?: DynamicTextSizeType
}) => {
  if (children == undefined) {
    return null
  }
  return (
    <Heading
      {...(id ? { id: id } : {})}
      as={heading}
      className={`dynamic-heading dynamic-headline headline-${size}${
        className && ` ${className}`
      }`}
      variant={`headline.${size}`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Heading>
  )
}

export const SectionTitle = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`section-title${className && ` ${className}`}`}
      variant={`sectionTitle.default`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}

export const QuoteL = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`quote-l${className && ` ${className}`}`}
      variant={`quote.l`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}

export const QuoteM = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`quote-m${className && ` ${className}`}`}
      variant={`quote.m`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}

export const DynamicQuote = ({
  id = '',
  styles = {},
  color = '',
  variant = 'l',
  children,
}: TypographyPropsType & { variant?: DynamicQuoteVariantType }) => {
  if (children == undefined) {
    return null
  }
  const QuoteComponent = variant === 'm' ? QuoteM : QuoteL

  return (
    <QuoteComponent
      id={id}
      styles={styles}
      color={color}
      className="dynamic-quote"
    >
      {children}
    </QuoteComponent>
  )
}

export const BodyL = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-l${className && ` ${className}`}`}
      variant={`body.l`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}
export const BodyLBold = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-l-bold${className && ` ${className}`}`}
      variant={`body.l.bold`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}

export const BodyM = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-m${className && ` ${className}`}`}
      variant={`body.m`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}
export const BodyMBold = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-m-bold${className && ` ${className}`}`}
      variant={`body.m.bold`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}
export const BodyS = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-s${className && ` ${className}`}`}
      variant={`body.s`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}
export const BodySBold = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-s-bold${className && ` ${className}`}`}
      variant={`body.s.bold`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}
export const BodyXs = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-xs${className && ` ${className}`}`}
      variant={`body.xs`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}
export const BodyXsBold = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Paragraph
      {...(id ? { id: id } : {})}
      className={`body-xs-bold${className && ` ${className}`}`}
      variant={`body.xs.bold`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Paragraph>
  )
}

export const Label = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`label${className && ` ${className}`}`}
      variant={`label.default`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}

export const ButtonLabel = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`label-button${className && ` ${className}`}`}
      variant={`label.button`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}

export const ButtonLabelUnderline = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`label-button-underline${className && ` ${className}`}`}
      variant={`label.button.underline`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}

export const StatL = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`stat-l${className && ` ${className}`}`}
      variant={`stat.l`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}
export const StatM = ({
  id = '',
  styles = {},
  color = '',
  className = '',
  children,
}: TypographyPropsType) => {
  if (children == undefined) {
    return null
  }
  return (
    <Text
      {...(id ? { id: id } : {})}
      className={`stat-m${className && ` ${className}`}`}
      variant={`stat.m`}
      sx={{ ...styles, color: color }}
    >
      {children}
    </Text>
  )
}
