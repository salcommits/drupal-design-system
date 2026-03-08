import { ComponentConfig } from '@measured/puck'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { NewsItem } from '@idx/design-system/base/molecules/news-item/news-item'

export const newsItemFields: ComponentConfig = {
  fields: {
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
  render: ({
    imageSrc,
    imageAlt,
    title,
    heading,
    categoryTitle,
    categoryUrl,
    body,
    date,
    linkUrl,
    linkTitle,
  }) => {
    return (
      <NewsItem
        image={{
          src: imageSrc,
          alt: imageAlt,
        }}
        title={{
          title: title,
          heading: heading,
        }}
        category={{
          title: categoryTitle,
          url: categoryUrl,
        }}
        date={date}
        body={body}
        link={{
          title: linkTitle,
          url: linkUrl,
        }}
      />
    )
  },
}
