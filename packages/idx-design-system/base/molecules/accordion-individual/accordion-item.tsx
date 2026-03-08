import { useEffect, useState, ReactNode } from 'react'
import { AccordionIndividual } from '@idx/design-system/base/molecules/accordion-individual/accordion-individual'
import { AccordionBody } from '@idx/design-system/base/molecules/accordion-individual/accordion-body'
import { DynamicHeadingStyleType } from '@/base/atoms/typography/typography'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

type AccordionItemPropsType = {
  active: boolean
  title: string
  heading: DynamicHeadingStyleType
  children: ReactNode
  mode?: ColorModesType
}

export const AccordionItem = ({
  active,
  title,
  heading,
  children,
  mode,
}: AccordionItemPropsType) => {
  const [isActive, setIsActive] = useState(active)

  useEffect(() => setIsActive(active), [active])

  return (
    <Div>
      <AccordionIndividual
        title={title}
        isActive={isActive}
        onClick={() => setIsActive(!isActive)}
        mode={mode}
        heading={heading}
      />
      {isActive && <AccordionBody show={isActive}>{children}</AccordionBody>}
    </Div>
  )
}
