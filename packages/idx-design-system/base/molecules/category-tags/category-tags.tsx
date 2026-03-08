import { ReactNode } from 'react'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import {
  UrlTargetType,
  Tag,
} from '@/base/atoms/interactive-typography/interactive-typography'

export const CategoryTag = ({
  mode = 'light',
  href = '#',
  children,
  target = '_self',
}: {
  mode?: ColorModesType
  href?: string
  children: ReactNode
  target?: UrlTargetType
}) => {
  return (
    <Tag
      variant={`category-tags-${mode}`}
      text={children}
      href={href}
      target={target}
    />
  )
}
