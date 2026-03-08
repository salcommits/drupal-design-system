import { HeaderSimple } from '@idx/design-system/base/molecules/header/header'
import { ResponsiveSizeIndicator } from '@/components/responsive-size-indicator'
import menuLinks from '@/components/config/menu-links.json'

export const PageHeader = ({ transparent = false }) => {
  return (
    <>
      <HeaderSimple
        styles={{ zIndex: 6 }}
        overlay={transparent}
        menuLinks={menuLinks}
      />
      <ResponsiveSizeIndicator />
    </>
  )
}
