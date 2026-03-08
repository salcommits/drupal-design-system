import { ColumnsTextImage } from '@idx/design-system/base/molecules/columns-text-image/columns-text-image'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { ComponentConfig } from '@measured/puck'
import { Button } from '@idx/design-system/base/molecules/buttons/buttons'
import { useEffect, useState } from 'react'
import { dynamicHeadingStyleField } from '@idx/puck-connector/fields/typography/dynamic-heading'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const columnsTextImageFields: ComponentConfig = {
  fields: {
    image: imageField(),
    imageAlt: {
      type: 'text',
    },
    title: {
      type: 'text',
    },
    heading: dynamicHeadingStyleField,
    body: {
      type: 'textarea',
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
    image: '/assets/images/common/placeholder_1312x700.png',
    imageAlt: 'The placeholder image.',
    title: 'Lorem ipsum dolor sit amet consectetur.',
    heading: {
      level: 'h5',
      size: 'm',
    },
    body: 'Lorem ipsum dolor sit amet consectetur. Commodo felis odio adipiscing nisi massa adipiscing ac faucibus.',
    columns: 2,
  },
  render: ({ image, imageAlt, title, heading, body, columns }) => (
    <Grid variant={'nested'}>
      <ColumnsTextImage
        columns={columns}
        image={{
          src: image,
          alt: imageAlt,
        }}
        title={{
          title: title,
          heading: heading,
        }}
        body={body}
      />
    </Grid>
  ),
}
