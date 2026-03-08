import React from 'react'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import { Button } from '@idx/design-system/base/molecules/buttons/buttons'
import {
  DynamicHeadingStyleType,
  DynamicHeadline,
} from '@idx/design-system/base/atoms/typography/typography'
import {
  NewsItem,
  NewsItemPropsType,
} from '@idx/design-system/base/molecules/news-item/news-item'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

type LinkProps = {
  title: string
  url: string
}

export type NewsListingsPropsType = {
  title?: TitleProps
  link?: LinkProps
  items: NewsItemPropsType[]
  columns?: 2 | 3
  variation?: 'with-image' | 'without-image'
}

export const NewsListings = ({
  title,
  link,
  items,
  columns = 2,
  variation = 'with-image',
}: NewsListingsPropsType) => {
  const columnWidth = columns === 2 ? [12, 6, 6] : [12, 4, 4]

  return (
    <Flex variant={`news-listings`} className="news-listings">
      <Flex className={`news-variation-${variation} news-columns-${columns}`}>
        <Grid className={'grid-wrap'}>
          <Column width={[12]}>
            <Flex className={`title-wrap`}>
              {title && (
                <DynamicHeadline
                  size={title.heading.size}
                  heading={title.heading.level}
                >
                  {title.title}
                </DynamicHeadline>
              )}
              {link && (
                <Button
                  variant={'tertiary'}
                  iconRight={'chevron_right'}
                  href={link.url}
                >
                  {link.title}
                </Button>
              )}
            </Flex>
          </Column>
          <Column width={[12]}>
            {items && (
              <Grid className={'items-wrap'}>
                {items.slice(0, columns).map((item, index) => (
                  <Column width={columnWidth} key={`column-${index}`}>
                    <NewsItem
                      image={variation === 'with-image' ? item.image : null}
                      title={item.title}
                      category={item.category}
                      date={item.date}
                      body={item.body}
                      link={item.link}
                    />
                  </Column>
                ))}
              </Grid>
            )}
          </Column>
        </Grid>
      </Flex>
    </Flex>
  )
}
