import React, { ReactNode } from 'react'
import { Div } from '@idx/design-system/base/atoms/grid/div'

type AccordionBodyPropsType = {
  show: boolean
  children: ReactNode
}

export const AccordionBody = ({ show, children }: AccordionBodyPropsType) => {
  return (
    <Div className={`accordion-body ${show ? 'active' : ''}`}>
      {show && children}
    </Div>
  )
}
