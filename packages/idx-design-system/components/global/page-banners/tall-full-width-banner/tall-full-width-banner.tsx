import { BreadcrumbCollection } from '@/base/molecules/breadcrumb-collection/breadcrumb-collection'
import { BodyL, DisplayL } from '@/base/atoms/typography/typography'
import React from 'react'
import { Flex } from '@/base/atoms/grid/flex'
import { Image } from '@/base/atoms/image/Image'
import { Grid } from '@/base/atoms/grid/grid'
import { Column } from '@/base/atoms/grid/column'
import { Div } from '@/base/atoms/grid/div'
import { HeaderSimple, MenuLinksType } from '@/base/molecules/header/header'

type Image = {
  src: string
  alt: string
}

type Breadcrumb = {
  title: string
  href: string
}

export const TallFullWidthBanner = ({
  image,
  title,
  description,
  breadcrumbs,
  menuLinks,
  align = 'center',
  height = '800px',
}: {
  image: Image
  title: string
  align?: 'left' | 'center'
  description?: string
  height?: string
  breadcrumbs?: Breadcrumb[]
  menuLinks?: MenuLinksType[]
}) => {
  return (
    <Div variant="tall-full-width-banner">
      {menuLinks && (
        <HeaderSimple
          menuLinks={menuLinks}
          overlay={true}
          transitions={false}
        />
      )}
      <Div
        className={`tall-full-width-banner alignment-${align}`}
        styles={{
          height: [null, '440px', height],
        }}
      >
        <Div className="tall-full-width-banner-image">
          <Image
            src={image.src}
            alt={image.alt}
            imageProps={{
              sx: {
                layout: 'fill',
                objectFit: 'cover',
                objectPosition: 'center',
              },
            }}
          />
        </Div>
        <Div className="tall-full-width-banner-background">
          <Grid className="tall-full-width-banner-grid">
            <Column
              offset={align === 'center' ? [0, 0, 2] : [0, 0, 1]}
              width={[12, 12, 8]}
            >
              <Flex className="tall-full-width-banner-text">
                {breadcrumbs && (
                  <BreadcrumbCollection
                    breadcrumbs={breadcrumbs}
                    mode={'dark'}
                  />
                )}
                <DisplayL color={'base.5'}>{title}</DisplayL>
                {description && <BodyL color={'base.5'}>{description}</BodyL>}
              </Flex>
            </Column>
          </Grid>
        </Div>
      </Div>
    </Div>
  )
}
