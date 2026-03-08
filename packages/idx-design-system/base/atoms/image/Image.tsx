import NextImage from 'next/image'
import { AspectRatio, ThemeUIStyleObject } from 'theme-ui'
import React from 'react'

export const defaultImage = [
  'placeholder_4096x1991.png',
  'placeholder_1312x700.png',
  'placeholder_1600x480.png',
  'placeholder_224x236.png',
  'placeholder_200x200.png',
  '26_jan_celebration.png',
  'banner_social_shot.jpg',
  'career_milestone.png',
  'cricket.png',
  'diwali.jpg',
  'employee_appreciation_day.png',
  'flag_hosting.png',
  'funfair_portrait.png',
  'idx_employee_appreciation_banner.png',
  'idx_awards_night.png',
  'india_event.png',
  'kindness.jpeg',
  'live_image.jpg',
  'london_whitechapel_mission.png',
  'mardi_gras.jpg',
  'navratri.jpg',
  'nyc_thanksgiving.jpg',
  'pancakes.jpg',
  'social_barbecue_nation.png',
  'v_day.jpg',
]

export type ImageProps = {
  src: string
  alt: string
  ratio?: number
  imageProps?: object
  styles?: ThemeUIStyleObject
}

export const Image = ({ src, alt, ratio, imageProps, styles }: ImageProps) => {
  const nextImage = (
    <NextImage
      {...imageProps}
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
    />
  )

  if (ratio) {
    return (
      <AspectRatio ratio={ratio} sx={styles}>
        {nextImage}
      </AspectRatio>
    )
  }
  return nextImage
}
