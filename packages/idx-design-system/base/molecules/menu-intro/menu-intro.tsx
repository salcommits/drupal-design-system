import { Flex } from '@/base/atoms/grid/flex'
import { standardButtons } from '@/base/molecules/buttons/buttons'
import { BodyM, HeadlineM } from '@/base/atoms/typography/typography'
import React, { Children, isValidElement, ReactElement, ReactNode } from 'react'

type MenuIntroProps = {
  title: string
  description: string
  children?: ReactNode
}

export const MenuIntro = ({ title, description, children }: MenuIntroProps) => {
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
    <Flex
      variant="menu-intro"
      className="menu-intro"
      styles={{
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 'small2',
      }}
    >
      <Flex
        className="menu-intro--content"
        styles={{
          gap: 'small3',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <HeadlineM>{title}</HeadlineM>
        <BodyM>{description}</BodyM>
      </Flex>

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
