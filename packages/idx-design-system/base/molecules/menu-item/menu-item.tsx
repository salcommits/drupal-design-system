import { Div } from '@/base/atoms/grid/div'
import { Icon } from '@/base/atoms/icons/icons'
import Link from 'next/link'
import { UrlTargetType } from '@/base/atoms/interactive-typography/interactive-typography'

type MenuItemProps = {
  title: string
  href?: string
  target?: UrlTargetType
  arrow?: null | 'down' | 'right' | 'up'
  isActive?: boolean
  isChild?: boolean
  onClick?: (e) => void
}

export const MenuItem = ({
  title,
  href = '',
  target = '_self',
  arrow = null,
  isActive = false,
  isChild = false,
  onClick,
}: MenuItemProps) => {
  const icon = !isChild && arrow && `chevron_${arrow}`
  const classNames = [
    'menu-item-link',
    isActive ? 'active' : '',
    isChild ? 'child-item' : '',
  ]
  return (
    <Div variant={'menu-item'} className="menu-item">
      <Link
        href={href}
        className={classNames.join(' ')}
        target={target}
        onClick={onClick}
      >
        {title}
        {icon && (
          <Icon
            name={icon}
            mode="dark"
            height={20}
            width={20}
            styles={{ display: 'inline-flex' }}
          />
        )}
      </Link>
    </Div>
  )
}
