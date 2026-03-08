import NextImage from 'next/image'

const faviconImageMetadata = [
  {
    contentType: 'image/png',
    size: { width: 16, height: 16 },
    id: 'small3',
  },
  {
    contentType: 'image/png',
    size: { width: 24, height: 24 },
    id: 'small2',
  },
  {
    contentType: 'image/png',
    size: { width: 32, height: 32 },
    id: 'small1',
  },
  {
    contentType: 'image/png',
    size: { width: 64, height: 64 },
    id: 'medium1',
  },
  {
    contentType: 'image/png',
    size: { width: 128, height: 128 },
    id: 'large2',
  },
  {
    contentType: 'image/png',
    size: { width: 256, height: 256 },
    id: 'large1',
  },
]

type FaviconProps = {
  size: 256 | 128 | 64 | 32 | 24 | 16
}

export const Favicon = () => {
  return (
    <>
      {faviconImageMetadata.map((item) => {
        const sizes = `${item.size.width}x${item.size.height}`
        const src = `/assets/favicons/favicon-${item.size.width}.png`
        return (
          <link
            rel="icon"
            href={src}
            type={item.contentType}
            sizes={sizes}
            key={`favicon-${sizes}`}
          />
        )
      })}
      <link
        rel="icon"
        href="/assets/favicons/favicon.svg"
        type="image/svg+xml"
        sizes="any"
      />
      <link
        rel="apple-touch-icon"
        href="/assets/favicons/apple-touch-icon.png"
        sizes="180x180"
      />
    </>
  )
}

export const FaviconImage = ({ size }: FaviconProps) => {
  const src = `/assets/favicons/favicon-${size}.png`
  return (
    <NextImage
      src={src}
      alt={`Favicon with size ${size}`}
      width={size}
      height={size}
    />
  )
}
