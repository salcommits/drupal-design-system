import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import {
  BodyS,
  DynamicHeadline,
  DynamicHeadingStyleType,
} from '@idx/design-system/base/atoms/typography/typography'
import { standardButtons } from '@idx/design-system/base/molecules/buttons/buttons'
import React, { ReactElement, ReactNode, Children, isValidElement } from 'react'
import { Div } from '@idx/design-system/base/atoms/grid/div'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type CaptionType = {
  title?: TitleProps
  body?: string
  className?: string
  children?: ReactNode
}

export const Caption = ({
  title,
  body,
  className = '',
  children,
}: CaptionType) => {
  const standardButtonsComponents = Object.values(standardButtons).map(
    (button) => button.component,
  )
  const isValidChild = (child: ReactNode): child is ReactElement =>
    isValidElement(child) &&
    standardButtonsComponents.some(
      (component) => component === (child.type as React.ComponentType),
    )
  const validChildren: ReactNode[] =
    Children.toArray(children).filter(isValidChild)

  return (
    <Div variant={`caption`} className={className}>
      <Flex className={`caption`}>
        <Flex className={`text-wrap`}>
          {title && (
            <DynamicHeadline
              size={title.heading.size}
              heading={title.heading.level}
            >
              {title.title}
            </DynamicHeadline>
          )}
          {body && <BodyS>{body}</BodyS>}
        </Flex>
        {validChildren && (
          <Flex className={`button-wrap`}>{validChildren}</Flex>
        )}
      </Flex>
    </Div>
  )
}
