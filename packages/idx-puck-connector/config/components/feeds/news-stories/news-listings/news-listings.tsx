import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'

import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { useEffect, useState } from 'react'
import { Button } from '@idx/design-system/base/molecules/buttons/buttons'
import { NewsListings } from '@idx/design-system/components/feeds/news-stories/news-listings/news-listings'

export const newsListingsFields: ComponentConfig = {
  fields: {
    variation: {
      type: 'select',
      label: 'Variation',
      options: [
        { label: 'With image', value: 'with-image' },
        { label: 'Without image', value: 'without-image' },
      ],
    },
    title: {
      type: 'text',
      label: 'Title',
    },
    heading: dynamicHeadingStyleField,
    linkTitle: {
      label: 'Link title',
      type: 'text',
    },
    linkUrl: {
      label: 'Link URL',
      type: 'text',
    },
    items: {
      label: 'Items',
      type: 'array',
      getItemSummary: (item) => item.title || 'New',
      arrayFields: {
        imageSrc: {
          label: 'Image',
          type: 'text',
        },
        imageAlt: {
          label: 'Image alt text',
          type: 'text',
        },
        title: {
          type: 'text',
          label: 'Title',
        },
        heading: dynamicHeadingStyleField,
        categoryTitle: {
          label: 'Category title',
          type: 'text',
        },
        categoryUrl: {
          label: 'Category URL',
          type: 'text',
        },
        date: {
          type: 'text',
          label: 'Date',
        },
        body: {
          type: 'textarea',
          label: 'Body',
        },
        linkTitle: {
          label: 'Link title',
          type: 'text',
        },
        linkUrl: {
          label: 'Link URL',
          type: 'text',
        },
      },
    },
    columns: {
      type: 'custom',
      render: ({ onChange, value }) => {
        const [selected, setSelected] = useState(value)
        const labels = [
          { label: '2', value: 2 },
          { label: '3', value: 3 },
        ]
        useEffect(() => {
          onChange(selected)
        }, [selected])
        return (
          <>
            <h5>Columns</h5>
            {labels.map((label, index) => {
              return (
                <Button
                  key={label.label + index}
                  variant={selected === label.value ? 'primary' : 'secondary'}
                  value={label.value}
                  onClick={({ target }) =>
                    setSelected(parseInt((target as HTMLButtonElement).value))
                  }
                >
                  {label.label}
                </Button>
              )
            })}
          </>
        )
      },
    },
  },
  defaultProps: {
    variation: 'with-image',
    columns: 2,
  },
  render: ({
    variation,
    title,
    heading,
    linkUrl,
    linkTitle,
    items,
    columns,
  }) => {
    // Formatting link data to be passed to NewsItem.
    items = items.map((item) => {
      return {
        ...item,
        image: {
          src: item.imageSrc,
          alt: item.imageAlt,
        },
        title: {
          title: item.title,
          heading: item.heading,
        },
        category: {
          url: item.categoryUrl,
          title: item.categoryTitle,
        },
        link: {
          url: item.linkUrl,
          title: item.linkTitle,
        },
      }
    })
    return (
      <Grid>
        <Column width={[12]}>
          <NewsListings
            title={{
              title: title,
              heading: heading,
            }}
            link={{
              title: linkTitle,
              url: linkUrl,
            }}
            items={items}
            columns={columns}
            variation={variation}
          />
        </Column>
      </Grid>
    )
  },
}
