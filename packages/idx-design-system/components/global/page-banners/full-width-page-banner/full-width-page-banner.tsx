import React from 'react'
import { Image, ImageProps } from '@/base/atoms/image/Image'
import { BreadcrumbCollection } from '@/base/molecules/breadcrumb-collection/breadcrumb-collection'
import { DisplayL, BodyL } from '@/base/atoms/typography/typography'
import { Grid } from '@/base/atoms/grid/grid'
import { Flex } from '@/base/atoms/grid/flex'
import { Column } from '@/base/atoms/grid/column'
import { Div } from '@idx/design-system/base/atoms/grid/div'

type BreadcrumbItem = {
  title: string
  href: string
}

type FullWidthPageBannerPropsType = {
  columns?: number
  image: ImageProps
  title: string
  subTitle: string
  breadcrumbs?: BreadcrumbItem[]
  showBreadcrumbs?: boolean
}

export const FullWidthPageBanner = ({
  columns = 12,
  image,
  title,
  subTitle,
  breadcrumbs,
  showBreadcrumbs = true,
}: FullWidthPageBannerPropsType) => {
  const columnWidth = [columns]

  return (
    <Div variant={`full-width-page-banner`}>
      <Div className="full-width-banner-image">
        <Image
          ratio={4 / 3}
          src={image.src}
          alt={image.alt}
          imageProps={{
            sx: {
              layout: 'fill',
              objectFit: 'cover',
              objectPosition: 'top',
            },
          }}
        />
      </Div>

      <Div className="full-width-banner-text">
        <Grid
          className="full-width-banner-text-grid"
          styles={{
            height: '100%',
          }}
        >
          <Column
            width={columnWidth}
            offset={[1]}
            styles={{
              height: '100%',
            }}
          >
            <Flex
              className="full-width-banner-text-flex"
              styles={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'flex-end',
                height: '100%',
                gap: '0',
              }}
            >
              {showBreadcrumbs && (
                <Flex
                  styles={{
                    flexDirection: 'row',
                  }}
                  className="full-width-banner-text-breadcrumb"
                >
                  <BreadcrumbCollection
                    breadcrumbs={breadcrumbs}
                    mode="light"
                  />
                </Flex>
              )}
              <Flex
                className="full-width-banner-text-items"
                styles={{
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                <DisplayL>{title}</DisplayL>
                <BodyL>{subTitle}</BodyL>
              </Flex>
            </Flex>
          </Column>
        </Grid>
      </Div>
    </Div>
  )
}
