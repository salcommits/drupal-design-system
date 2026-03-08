import { BodyMBold, BodyS, StatL } from '@/base/atoms/typography/typography'
import { Pictogram } from '@/base/atoms/pictograms/pictograms'

import { Flex } from '@/base/atoms/grid/flex'
import { TextLink } from '@/base/molecules/buttons/buttons'
import React from 'react'
import { ThemeUICSSObject } from '@theme-ui/css'
import { Div } from '@/base/atoms/grid/div'

export type FullStatItemPropsType = {
  pictogram?: string
  stat?: string
  title?: string
  body?: string
  align?: 'left' | 'center'
  link?: {
    url: string
    text: string
  }
}

export const StatFullItem = ({
  pictogram,
  stat,
  title,
  body,
  align = 'left',
  link,
}: FullStatItemPropsType) => {
  const alignStyleBase: ThemeUICSSObject = {
    alignItems: align == 'left' ? 'flex-start' : 'center',
    textAlign: align === 'left' ? 'left' : 'center',
  }
  return (
    <Flex
      variant={`stat-full`}
      styles={{
        gap: 'small3',
        ...alignStyleBase,
      }}
    >
      <Flex
        className="wrapper"
        styles={{
          ...alignStyleBase,
          gap: 'small4',
        }}
      >
        <Flex
          className="wrapper"
          styles={{
            ...alignStyleBase,
            gap: 'small4',
          }}
        >
          <Flex
            className="wrapper"
            styles={{
              ...alignStyleBase,
              gap: 'small4',
            }}
          >
            <Flex
              className="icon-wrapper"
              styles={{
                ...alignStyleBase,
                gap: '0',
              }}
            >
              {pictogram && (
                <Pictogram
                  // Invert icon mode opposite to the mode of the stats item.
                  mode={'dark'}
                  name={pictogram}
                  width={48}
                  height={48}
                />
              )}
            </Flex>
            {stat && <StatL>{stat}</StatL>}
          </Flex>
          {title && <BodyMBold>{title}</BodyMBold>}
        </Flex>
        {body && <BodyS>{body}</BodyS>}
      </Flex>
      <Div className={`align-${align}`}>
        {link && <TextLink href={link.url}>{link.text}</TextLink>}
      </Div>
    </Flex>
  )
}
