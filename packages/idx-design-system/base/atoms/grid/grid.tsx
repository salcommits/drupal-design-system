import {
  Grid as TUIGrid,
  ThemeUIStyleObject,
  GridProps,
  Container,
} from 'theme-ui'

interface GridPropsType extends GridProps {
  variant?: 'nested' | 'full'
  styles?: ThemeUIStyleObject
  width?: number[]
  className?: string
  children?: React.ReactNode
}

export const Grid = ({
  variant = 'full',
  styles = {},
  className = '',
  children,
  ...props
}: GridPropsType) => {
  const grid = (
    <TUIGrid
      className={`grid${className && ` ${className}`}`}
      sx={{
        alignItems: 'center',
        px: variant === 'nested' ? ['medium3', 'medium3', '176px'] : 'medium3',
        ...styles,
      }}
      columns={['repeat(4, 1fr)', 'repeat(12, 1fr)']}
      gap={['small2', 'small3', 'small1']}
      {...props}
    >
      {children}
    </TUIGrid>
  )

  return <Container className="container">{grid}</Container>
}
