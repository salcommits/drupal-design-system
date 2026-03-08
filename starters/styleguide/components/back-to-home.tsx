import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { BackButton } from '@idx/design-system/base/molecules/buttons/buttons'
import { Div } from '@idx/design-system/base/atoms/grid/div'

export const BackToHome = () => {
  const pathname = usePathname()

  if (pathname !== '/') {
    return (
      <Div
        styles={{
          position: 'fixed',
          bg: 'base.5',
          top: '0',
          left: '0',
          pt: 'small3',
          pl: 'small3',
        }}
      >
        <Link href={'/'}>
          <BackButton variant="tertiary">Home</BackButton>
        </Link>
      </Div>
    )
  }
}
