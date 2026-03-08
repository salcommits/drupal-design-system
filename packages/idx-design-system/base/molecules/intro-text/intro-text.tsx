import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import {
  DynamicDisplay,
  DynamicHeadingStyleType,
  SectionTitle,
} from '@idx/design-system/base/atoms/typography/typography'
import { standardButtons } from '@idx/design-system/base/molecules/buttons/buttons'
import React, { ReactElement, ReactNode, Children, isValidElement } from 'react'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type IntroTextType = {
  sectionTitle?: string
  mainTitle?: TitleProps
  body?: ReactElement
  children?: ReactNode
}

export const IntroText = ({
  sectionTitle,
  mainTitle,
  body,
  children,
}: IntroTextType) => {
  const standardButtonsComponents = Object.values(standardButtons).map(
    (button) => button.component,
  )
  const isValidChild = (child: ReactNode): child is ReactElement =>
    isValidElement(child) &&
    standardButtonsComponents.some(
      (component) => component === (child.type as React.ComponentType),
    )
  const validChildren: ReactNode[] = Children.toArray(children)
    .filter(isValidChild)
    .slice(0, 3)

  return (
    <Flex
      styles={{
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
      }}
      variant={`intro-text`}
    >
      {sectionTitle && <SectionTitle>{sectionTitle}</SectionTitle>}
      {mainTitle && (
        <DynamicDisplay
          heading={mainTitle.heading.level}
          size={mainTitle.heading.size}
        >
          {mainTitle.title}
        </DynamicDisplay>
      )}
      {body && body}

      {validChildren && (
        <Flex
          className={'child-wrap'}
          styles={{
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          }}
        >
          {validChildren}
        </Flex>
      )}
    </Flex>
  )
}
