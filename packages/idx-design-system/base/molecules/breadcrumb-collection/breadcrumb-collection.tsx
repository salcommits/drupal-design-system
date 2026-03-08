import { BreadcrumbItem } from '@/base/molecules/breadcrumb-item/breadcrumb-item'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'
import { Div } from '@/base/atoms/grid/div'
import { useBreakpointIndex } from '@theme-ui/match-media'

interface BreadcrumbItem {
  title: string
  href: string
}

export type BreadcrumbCollection = BreadcrumbItem[]

type BreadcrumbCollectionPropsType = {
  breadcrumbs?: BreadcrumbCollection
  mode?: ColorModesType
}

export const BreadcrumbCollection = ({
  breadcrumbs = [],
  mode = 'light',
}: BreadcrumbCollectionPropsType) => {
  return (
    <Div variant={`breadcrumb-collection-${mode}`}>
      {breadcrumbs && (
        <Div
          className={
            useBreakpointIndex() === 0 ? 'breadcrumb-collection-mobile' : ''
          }
        >
          <nav>
            {breadcrumbs.map(({ title, href }) => (
              <BreadcrumbItem
                key={`${title}-${href}`}
                href={href}
                mode={mode}
                title={title}
              />
            ))}
          </nav>
        </Div>
      )}
    </Div>
  )
}
