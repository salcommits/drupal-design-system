import React, { ReactNode, useContext } from 'react'
import { Image } from '@/base/atoms/image/Image'
import { DisplayL, BodyL } from '@/base/atoms/typography/typography'
import { Grid } from '@/base/atoms/grid/grid'
import { Flex } from '@/base/atoms/grid/flex'
import { Column } from '@/base/atoms/grid/column'
import { Div } from '@idx/design-system/base/atoms/grid/div'

import { IDXComponentConfig } from '@/providers/IDXDesignSystemProvider'
import { HeaderSimple, MenuLinksType } from '@/base/molecules/header/header'

type ImageProps = {
  src: string
  alt: string
}

type SimpleHeroBannerPropsType = {
  overlay?: boolean
  columns?: number
  image: ImageProps
  title: string
  subTitle: string
  align?: 'left' | 'center'
  buttons?: ReactNode
  height?: string
  menuLinks?: MenuLinksType[]
  style?: React.CSSProperties
}

export const SimpleHeroBanner = ({
  columns = 12,
  image,
  title,
  subTitle,
  align = 'left',
  buttons,
  height = '800px',
  menuLinks = [],
}: SimpleHeroBannerPropsType) => {
  const columnWidth = [columns]
  const { config } = useContext(IDXComponentConfig)
  const overlay = config.component['simple-hero-banner'].overlay

  return (
    <Div variant={`simple-hero-banner`} className={`simple-hero-banner`}>
      <HeaderSimple
        overlay={overlay}
        menuLinks={menuLinks}
        transitions={false}
        styles={{
          position: overlay ? 'absolute' : 'relative',
        }}
      />
      <Div
        className="simple-hero-banner-image"
        styles={{
          height: height,
        }}
      >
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
      <Div className="simple-hero-banner-text">
        <Grid className="simple-hero-banner-text-grid">
          <Column width={columnWidth} offset={[1]}>
            <Flex
              className="simple-hero-banner-text-flex"
              styles={{
                alignItems: align === 'center' ? 'center' : 'flex-start',
                textAlign: align === 'center' ? 'center' : 'left',
              }}
            >
              <Flex
                className="simple-hero-banner-text-items"
                styles={{
                  flexDirection: 'column',
                  alignItems: align === 'center' ? 'center' : 'flex-start',
                  textAlign: align === 'center' ? 'center' : 'left',
                }}
              >
                <DisplayL>{title}</DisplayL>
                <BodyL>{subTitle}</BodyL>
                {buttons && (
                  <Flex className="simple-hero-banner-text-items-buttons">
                    {buttons}
                  </Flex>
                )}
              </Flex>
            </Flex>
          </Column>
        </Grid>
      </Div>
    </Div>
  )
}
