import React from 'react'
import { BreadcrumbCollection } from '@/base/molecules/breadcrumb-collection/breadcrumb-collection'
import { DisplayL, BodyL } from '@/base/atoms/typography/typography'
import { Flex } from '@/base/atoms/grid/flex'
import { Div } from '@idx/design-system/base/atoms/grid/div'

export const SimplePageBanner = ({
  title,
  subTitle,
  breadcrumbs = [],
  showBreadcrumbs = true,
}: {
  title: string
  subTitle: string
  breadcrumbs?: BreadcrumbCollection
  showBreadcrumbs?: boolean
}) => {
  return (
    <Div variant={`simple-page-banner`}>
      <Flex className="simple-page-banner--flex">
        <Flex className="simple-page-banner--breadcrumb">
          {showBreadcrumbs && breadcrumbs.length > 0 && (
            <BreadcrumbCollection breadcrumbs={breadcrumbs} mode="dark" />
          )}
        </Flex>
        <Flex className="simple-page-banner--text">
          <DisplayL className={'simple-page-banner--text--header'}>
            {title}
          </DisplayL>
          <BodyL className={'simple-page-banner--text--body'}>{subTitle}</BodyL>
        </Flex>
      </Flex>
    </Div>
  )
}
