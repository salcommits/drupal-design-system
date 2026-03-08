import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { ComponentConfig } from '@measured/puck'
import { YouTubeVideoPlayer } from '@idx/design-system/base/molecules/youtube-video-player/youtube-video-player'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { imageField } from '@idx/puck-connector/fields/image/image'

export const youTubeVideoPlayerFields: ComponentConfig = {
  fields: {
    videoId: {
      label: 'Video ID',
      type: 'text',
    },
    title: {
      label: 'Title',
      type: 'text',
    },
    thumbnail: imageField(),
    columns: {
      label: 'Columns',
      type: 'select',
      options: [
        { label: 'Large', value: 10 },
        { label: 'Medium', value: 8 },
        { label: 'Small', value: 6 },
      ].map((item) => ({
        label: item.label,
        value: item.value,
      })),
    },
  },
  defaultProps: {
    columns: 10,
  },
  render: ({ videoId, title, thumbnail, columns }) => (
    <Grid>
      <Column width={[columns]}>
        <YouTubeVideoPlayer id={videoId} title={title} thumbnail={thumbnail} />
      </Column>
    </Grid>
  ),
}
