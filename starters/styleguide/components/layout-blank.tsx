import { DebugInfo } from '@/components/debug-info'
import { PageHeader } from '@/components/header'
import { FooterSimple } from '@/components/footers/simple/simple'
import menuLinks from '@/components/config/menu-links.json'

export function LayoutBlank({ template, children }) {
  return (
    <>
      <PageHeader />
      <div
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <main>{children}</main>
        {template ? (
          <FooterSimple copyright="IDX Design System" menuLinks={menuLinks} />
        ) : (
          <DebugInfo />
        )}
      </div>
    </>
  )
}
