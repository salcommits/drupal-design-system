import { Container, Flex as TUIFlex, ThemeUIStyleObject } from 'theme-ui'
import { ReactNode } from 'react'

export interface FlexPropsType {
  styles?: ThemeUIStyleObject
  children?: ReactNode
  variant?: string
  className?: string
  onClick?: () => void
  container?: boolean
}

export const Flex = ({
  styles = {},
  children,
  variant,
  className = '',
  onClick,
  container = false,
  ...props
}: FlexPropsType) => {
  const flex = (
    <TUIFlex
      className={`flex${className && ` ${className}`}`}
      onClick={onClick}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'small3',
        ...styles,
      }}
      variant={variant}
      {...props}
    >
      {children}
    </TUIFlex>
  )
  return container ? <Container>{flex}</Container> : flex
}

type FlexProps = FlexPropsType & {
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export const FlexOnMouse: React.FunctionComponent<FlexProps> = (props) => {
  return <Flex {...props} />
}
