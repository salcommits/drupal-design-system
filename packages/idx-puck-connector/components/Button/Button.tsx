import '@/components/Button/Button.css'
import { ReactNode, MouseEventHandler } from 'react'

export const Button = ({
  onClick,
  children,
  variant,
  value,
}: {
  onClick: MouseEventHandler<HTMLButtonElement>
  children: ReactNode
  variant?: string
  value?: string | number | readonly string[]
}) => (
  <button className={`puck-button ${variant}`} onClick={onClick} value={value}>
    {children}
  </button>
)

export const ButtonGroup = ({ children }) => (
  <div className={`puck-button-group `}>{children}</div>
)
