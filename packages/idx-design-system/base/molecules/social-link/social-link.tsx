import { Link } from '@/base/atoms/interactive-typography/interactive-typography'
import { Icon } from '@/base/atoms/icons/icons'

export type socialLinkType = {
  url: string
  icon: string
}

export const SocialLink = ({ url, icon }: socialLinkType) => {
  return (
    <Link
      href={url}
      variant="social-links.item"
      text={<Icon height={24} width={24} mode={'dark'} name={icon} />}
    />
  )
}
