import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import {
  DynamicHeadline,
  DynamicHeadingStyleType,
} from '@idx/design-system/base/atoms/typography/typography'
import { standardButtons } from '@idx/design-system/base/molecules/buttons/buttons'
import React, { ReactElement, ReactNode, Children, isValidElement } from 'react'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type FooterSignpostType = {
  title: TitleProps
  body?: ReactElement
  button: ReactNode
}

export const FooterSignpost = ({ title, body, button }: FooterSignpostType) => {
  const standardButtonsComponents = Object.values(standardButtons).map(
    (button) => button.component,
  )
  const isValidChild = (child: ReactNode): child is ReactElement =>
    isValidElement(child) &&
    standardButtonsComponents.some(
      (component) => component === (child.type as React.ComponentType),
    )
  const validChildren: ReactNode[] = Children.toArray(button)
    .filter(isValidChild)
    .slice(0, 3)

  return (
    <Flex
      styles={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        gap: 'small2',
      }}
      variant={`footer-signpost`}
    >
      <DynamicHeadline heading={title.heading.level} size={title.heading.size}>
        {title.title}
      </DynamicHeadline>
      {body && body}

      {validChildren && <Flex className={'child-wrap'}>{validChildren}</Flex>}
    </Flex>
  )
}
