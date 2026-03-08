import React from 'react'
import { Signpost } from '@idx/design-system/base/molecules/signpost/signpost'
import { Flex } from '@/base/atoms/grid/flex'
import { DynamicHeadingStyleType } from '@/base/atoms/typography/typography'

export type SignpostData = {
  image: string
  imageAlt: string
  title: string
  heading: DynamicHeadingStyleType
  sectionTitle: string
  description: string
  linkUrl: string
  linkTitle: string
}

type MultipleSignpostsPropsType = {
  signpostsData: SignpostData[]
  variation?: string
}

export const MultipleSignposts = ({
  signpostsData,
  variation = 'large-two',
}: MultipleSignpostsPropsType) => {
  const getSignPostData = (number: number, signposts: SignpostData[]) =>
    signposts.slice(0, number)

  let selectedSignpostsData

  switch (variation) {
    case 'large-two':
      selectedSignpostsData = getSignPostData(2, signpostsData)
      break
    case 'large-three':
      selectedSignpostsData = getSignPostData(3, signpostsData)
      break
    default:
      selectedSignpostsData = signpostsData
      break
  }

  return (
    <Flex
      variant={`multiple-signposts`}
      className={`multiple-signposts`}
      styles={{
        justifyContent: 'flex-start',
        alignItems: 'stretch',
      }}
    >
      {selectedSignpostsData.map((signpost, index) => (
        <Signpost
          key={index}
          size="large"
          image={{
            src: signpost.image,
            alt: signpost.imageAlt,
          }}
          title={{
            title: signpost.title,
            heading: signpost.heading,
          }}
          section_title={signpost.sectionTitle}
          description={signpost.description}
          link={{
            url: signpost.linkUrl,
            label: signpost.linkTitle,
          }}
        />
      ))}
    </Flex>
  )
}
