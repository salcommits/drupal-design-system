import { Icon } from '@/base/atoms/icons/icons'
import { Link as TUILink } from 'theme-ui'
import { Box } from 'theme-ui'
import Link from 'next/link'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

export type BreadcrumbItemPropsType = {
  mode?: ColorModesType
  href?: string | null
  title?: string
}

export const BreadcrumbItem = ({
  mode = 'light',
  href = null, // If null (no value passed in props), then render as an "active" string.
  title,
}: BreadcrumbItemPropsType) => {
  // Truncate item string and save back to the title prop.
  if (title && title.toString().length > 40) {
    title = `${title.toString().slice(0, 37)}...`
  }

  return href ? (
    <Link href={href as string} passHref legacyBehavior>
      <TUILink variant={`breadcrumb-item-${mode}`}>
        {title}
        <Icon
          name="chevron_right"
          mode={mode === 'dark' ? 'light' : 'dark'}
          height={20}
          width={20}
          styles={{ pl: 'xsmall1' }}
        />
      </TUILink>
    </Link>
  ) : (
    <Box variant={`breadcrumb-item-active-${mode}`}>{title}</Box>
  )
}
