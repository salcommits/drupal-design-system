import { ReactNode, useContext, useEffect, useRef, useState } from 'react'
import Head from 'next/head'
import { Box, Flex, Spinner } from 'theme-ui'
import { useTheme } from '@idx/design-system/theme/theme'
import {
  BodyM,
  Label,
} from '@idx/design-system/base/atoms/typography/typography'

import { defaultIcons, Icon } from '@idx/design-system/base/atoms/icons/icons'
import {
  defaultPictograms,
  Pictogram,
} from '@idx/design-system/base/atoms/pictograms/pictograms'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import {
  ColorSwatch,
  GradientSwatch,
  RadiusSwatch,
  ShadowSwatch,
} from '@/components/swatches'
import { SectionTitle as Title } from '@/components/section/section-title'
import { SectionWrapper } from '@/components/section/section-wrapper'
import { SectionInner } from '@/components/section/section-inner'
import initialData from '@/pages/atoms/index-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { Config } from '@measured/puck'
import { getTypographyFields } from '@/config/base/atoms/typography/typography'
import { FaviconImage } from '@idx/design-system/base/atoms/favicon/favicon'
import { IDXStyleguideLoading } from '../_app'

const columnsGenerator = (color: string): ReactNode => {
  const columns = []

  for (let i = 1; i <= 12; i++) {
    columns.push(
      <Column
        styles={{
          textAlign: 'center',
          bg: color,
          height: '100%',
          py: 'medium1',
          gridColumn: 'span 1',
        }}
        width={[1]}
        key={i}
      >
        {i}
      </Column>,
    )
  }
  return columns
}

export default function StyleGuidePage() {
  const [, setIsLoading, refreshData] = useContext(IDXStyleguideLoading)
  // Create puck component config
  const config: Config = {
    components: {
      Section: sectionFields,
      'display.l': getTypographyFields(
        'text',
        'display',
        'l',
        setIsLoading,
        refreshData,
      ),
      'display.m': getTypographyFields(
        'text',
        'display',
        'm',
        setIsLoading,
        refreshData,
      ),
      'display.s': getTypographyFields(
        'text',
        'display',
        's',
        setIsLoading,
        refreshData,
      ),
      'headline.l': getTypographyFields(
        'text',
        'headline',
        'l',
        setIsLoading,
        refreshData,
      ),
      'headline.m': getTypographyFields(
        'text',
        'headline',
        'm',
        setIsLoading,
        refreshData,
      ),
      'headline.s': getTypographyFields(
        'text',
        'headline',
        's',
        setIsLoading,
        refreshData,
      ),
      'sectionTitle.default': getTypographyFields(
        'text',
        'sectionTitle',
        'default',
        setIsLoading,
        refreshData,
      ),
      'quote.l': getTypographyFields(
        'text',
        'quote',
        'l',
        setIsLoading,
        refreshData,
      ),
      'quote.m': getTypographyFields(
        'text',
        'quote',
        'm',
        setIsLoading,
        refreshData,
      ),
      'body.l': getTypographyFields(
        'text',
        'body',
        'l',
        setIsLoading,
        refreshData,
      ),
      'body.m': getTypographyFields(
        'text',
        'body',
        'm',
        setIsLoading,
        refreshData,
      ),
      'body.s': getTypographyFields(
        'text',
        'body',
        's',
        setIsLoading,
        refreshData,
      ),
      'body.xs': getTypographyFields(
        'text',
        'body',
        'xs',
        setIsLoading,
        refreshData,
      ),
      'label.default': getTypographyFields(
        'text',
        'label',
        'default',
        setIsLoading,
        refreshData,
      ),
      'label.button': getTypographyFields(
        'text',
        'label',
        'button',
        setIsLoading,
        refreshData,
      ),
      'stat.l': getTypographyFields(
        'text',
        'stat',
        'l',
        setIsLoading,
        refreshData,
      ),
      'stat.m': getTypographyFields(
        'text',
        'stat',
        'm',
        setIsLoading,
        refreshData,
      ),
      'bodyLink.l': getTypographyFields(
        'links',
        'body',
        'l',
        setIsLoading,
        refreshData,
      ),
      'bodyLink.m': getTypographyFields(
        'links',
        'body',
        'm',
        setIsLoading,
        refreshData,
      ),
      'bodyLink.s': getTypographyFields(
        'links',
        'body',
        's',
        setIsLoading,
        refreshData,
      ),
      'bodyLink.xs': getTypographyFields(
        'links',
        'body',
        'xs',
        setIsLoading,
        refreshData,
      ),
      tag: getTypographyFields(
        'links',
        'tag',
        'default',
        setIsLoading,
        refreshData,
      ),
      'navigation.l': getTypographyFields(
        'links',
        'navigation',
        'l',
        setIsLoading,
        refreshData,
      ),
      'navigation.m': getTypographyFields(
        'links',
        'navigation',
        'm',
        setIsLoading,
        refreshData,
      ),
      'navigation.s': getTypographyFields(
        'links',
        'navigation',
        's',
        setIsLoading,
        refreshData,
      ),
      'breadcrumb.default': getTypographyFields(
        'links',
        'breadcrumb',
        'default',
        setIsLoading,
        refreshData,
      ),
      'breadcrumb.active': getTypographyFields(
        'links',
        'breadcrumb',
        'active',
        setIsLoading,
        refreshData,
      ),
    },
    root: {
      fields: {
        title: {
          type: 'custom',
          render: () => (
            <BodyM>Please select a component to change options</BodyM>
          ),
        },
      },
      render: ({ children, title, link }) => {
        const [isLoading] = useContext(IDXStyleguideLoading)

        const { theme } = useTheme()

        // Function to update the computed width for all spacing boxes
        const [computedWidth, setComputedWidth] = useState({})
        const boxRefs = useRef({})

        useEffect(() => {
          const updateComputedWidths = () => {
            const updatedWidths = {}

            Object.entries(theme.space).forEach(([label]) => {
              if (boxRefs.current[label]) {
                const width = getComputedStyle(boxRefs.current[label]).width
                updatedWidths[label] = width
              }
            })

            setComputedWidth(updatedWidths)
          }
          updateComputedWidths()
          window.addEventListener('resize', updateComputedWidths)

          return () => {
            window.removeEventListener('resize', updateComputedWidths)
          }
        }, [theme.space])

        return (
          <>
            {isLoading ? (
              <Spinner />
            ) : (
              <>
                <Title title={title} figmaLink={link} />
                <SectionWrapper title={'Grid'}>
                  <SectionInner title={'Main grid'}>
                    <Grid styles={{ bg: 'base.4', height: ['960px', '320px'] }}>
                      {columnsGenerator('#FFDBDB')}
                    </Grid>
                  </SectionInner>
                  <SectionInner title={'Nested grid'}>
                    <Grid
                      variant={'nested'}
                      styles={{ bg: 'base.4', height: ['960px', '320px'] }}
                    >
                      {columnsGenerator('#DFC7FF')}
                    </Grid>
                  </SectionInner>
                </SectionWrapper>
                {children}
                <SectionWrapper title={'Colour'}>
                  {Object.entries(theme.colors)
                    .filter(([key]) => key !== 'tints')
                    .map(([colorType, colorTypeData]) => (
                      <SectionInner
                        title={colorType}
                        key={colorType}
                        styles={{
                          pt: 'small2',
                          pb: 'small2',
                          h5: { textTransform: 'capitalize' },
                        }}
                      >
                        <Flex
                          sx={{ pt: 'small2', flexWrap: 'wrap', gap: 'small3' }}
                        >
                          {Object.entries(colorTypeData).map(
                            ([number, color]) => (
                              <ColorSwatch
                                key={`color-${colorType}-${number}`}
                                color={color}
                                text={`${colorType} ${number}`}
                              />
                            ),
                          )}
                        </Flex>
                      </SectionInner>
                    ))}
                  <SectionInner title={'Gradients'}>
                    <Flex sx={{ flexDirection: 'column', gap: '16px' }}>
                      <Flex sx={{ gap: 'small3', flexWrap: 'wrap' }}>
                        {Object.entries(theme.gradients).map(
                          ([name, gradient]) => (
                            <GradientSwatch
                              key={name}
                              gradient={gradient}
                              text={`Gradient ${name}`}
                              background="light"
                            />
                          ),
                        )}
                      </Flex>
                    </Flex>
                  </SectionInner>
                  <SectionInner title={'Tints'}>
                    <Flex sx={{ gap: 'small3', flexWrap: 'wrap' }}>
                      {Object.entries(theme.colors.tints).map(
                        ([color, number]) => (
                          <Flex
                            key={`tint-group-${color}`}
                            sx={{ gap: 'small3', flexWrap: 'wrap' }}
                          >
                            {Object.entries(number)
                              .sort()
                              .map(([percent, tintColor]) => (
                                <Box
                                  key={`${color}-${percent}`}
                                  sx={{
                                    bg: color === 'light' && 'base.1',
                                    borderRadius: 'small',
                                  }}
                                >
                                  <ColorSwatch
                                    color={tintColor}
                                    text={`Tint/${color
                                      .replace('tints', '')
                                      .replace('-', ' ')
                                      .replace('-', ' ')} ${percent}%`}
                                  />
                                </Box>
                              ))}
                          </Flex>
                        ),
                      )}
                    </Flex>
                  </SectionInner>
                  <SectionInner title={'Gradient Overlays'}>
                    <Flex sx={{ flexDirection: 'column', gap: '16px' }}>
                      <Flex sx={{ gap: 'small3', flexWrap: 'wrap' }}>
                        {Object.entries(theme.gradientOverlayLight).map(
                          ([name, gradient]) => (
                            <GradientSwatch
                              key={name}
                              gradient={gradient}
                              text={`${name} Light`}
                              background="dark"
                            />
                          ),
                        )}
                      </Flex>
                      <Flex sx={{ gap: 'small3', flexWrap: 'wrap' }}>
                        {Object.entries(theme.gradientOverlayDark).map(
                          ([name, gradient]) => (
                            <GradientSwatch
                              key={name}
                              gradient={gradient}
                              text={`${name} Dark`}
                              background="light"
                            />
                          ),
                        )}
                      </Flex>
                    </Flex>
                  </SectionInner>
                </SectionWrapper>
                <SectionWrapper title={'Shadow'}>
                  <Flex sx={{ gap: 'small3', flexWrap: 'wrap' }}>
                    {Object.entries(theme.shadows).map(([shadow]) => (
                      <ShadowSwatch key={`shadow-${shadow}`} shadow={shadow} />
                    ))}
                  </Flex>
                </SectionWrapper>
                <SectionWrapper title={'Radius'}>
                  <Flex sx={{ gap: 'small3', flexWrap: 'wrap' }}>
                    {Object.entries(theme.radii).map(
                      ([label, value]: [string, string[]]) => (
                        <Box
                          key={`radius-${label}`}
                          sx={{ textAlign: 'center' }}
                        >
                          <RadiusSwatch
                            key={`${label}`}
                            radius={value}
                            label={label}
                          />
                          <Label styles={{ pt: 'small3' }}>
                            {value.map((value, key) => (
                              <span
                                key={`responsive-radius-${value}-${key}`}
                                sx={{
                                  color: [
                                    key == 0 ? 'base.1' : 'base.2',
                                    key == 1 ? 'base.1' : 'base.2',
                                    key == 2 ? 'base.1' : 'base.2',
                                  ],
                                }}
                              >
                                {value}&nbsp;
                              </span>
                            ))}
                          </Label>
                        </Box>
                      ),
                    )}
                  </Flex>
                </SectionWrapper>
                <SectionWrapper title={'Spacing'}>
                  <Flex sx={{ gap: 'small3', flexWrap: 'wrap' }}>
                    {Object.entries(theme.space).map(([label, value]) => (
                      <Box key={`space-${label}`} sx={{ textAlign: 'center' }}>
                        <Box
                          ref={(element) => (boxRefs.current[label] = element)}
                          sx={{
                            width: value,
                            height: value,
                            bg: '#DFC7FF',
                            m: '0 auto',
                          }}
                        ></Box>
                        <Flex sx={{ flexDirection: 'column' }}>
                          <Label styles={{ pt: 'small3' }}>{label}</Label>
                          <Label styles={{ pt: 'small3' }}>
                            {computedWidth[label]}
                          </Label>
                        </Flex>
                      </Box>
                    ))}
                  </Flex>
                </SectionWrapper>
                <SectionWrapper title={'Icons'}>
                  <Flex
                    sx={{
                      gap: 'small3',
                      flexWrap: 'wrap',
                      py: 'small3',
                      px: 'medium1',
                    }}
                  >
                    {defaultIcons.map((iconName) => (
                      <Icon
                        key={`icon-dark-${iconName}`}
                        name={iconName}
                        mode={'dark'}
                        width={16}
                        height={16}
                      />
                    ))}
                  </Flex>
                  <Flex
                    sx={{
                      gap: 'small3',
                      flexWrap: 'wrap',
                      bg: 'base.1',
                      py: 'small3',
                      px: 'medium1',
                    }}
                  >
                    {defaultIcons.map((iconName) => (
                      <Icon
                        key={`icon-light-${iconName}`}
                        name={iconName}
                        mode={'light'}
                        width={16}
                        height={16}
                      />
                    ))}
                  </Flex>
                </SectionWrapper>
                <SectionWrapper title={'Pictograms'} bottom={false}>
                  <Flex
                    sx={{
                      gap: 'small3',
                      flexWrap: 'wrap',
                      py: 'small3',
                      px: 'medium1',
                    }}
                  >
                    {defaultPictograms.map((pictogramName) => (
                      <Pictogram
                        key={`pictogram-dark-${pictogramName}`}
                        name={pictogramName}
                        mode={'dark'}
                        width={90}
                        height={90}
                      />
                    ))}
                  </Flex>
                  <Flex
                    sx={{
                      gap: 'small3',
                      flexWrap: 'wrap',
                      bg: 'base.1',
                      py: 'small3',
                      px: 'medium1',
                    }}
                  >
                    {defaultPictograms.map((pictogramName) => (
                      <Pictogram
                        key={`pictogram-light-${pictogramName}`}
                        name={pictogramName}
                        mode={'light'}
                        width={90}
                        height={90}
                      />
                    ))}
                  </Flex>
                </SectionWrapper>
                <SectionWrapper title={'Favicon'} bottom={false}>
                  <Flex sx={{ flexDirection: 'row', gap: 'medium2' }}>
                    <FaviconImage size={256} />
                    <FaviconImage size={128} />
                    <FaviconImage size={64} />
                    <FaviconImage size={32} />
                    <FaviconImage size={24} />
                    <FaviconImage size={16} />
                  </Flex>
                </SectionWrapper>
              </>
            )}
          </>
        )
      },
    },
  }

  return (
    <>
      <Head>
        <title>Atoms | IDX Design System Preview </title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
