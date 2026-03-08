import LiteYouTubeEmbed from 'react-lite-youtube-embed'
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css'

type YouTubeVideoPlayerProps = {
  id: string
  title: string
  thumbnail?: string
}

export const YouTubeVideoPlayer = ({
  id,
  title,
  thumbnail = '',
}: YouTubeVideoPlayerProps) => {
  return <LiteYouTubeEmbed id={id} title={title} thumbnail={thumbnail} />
}
