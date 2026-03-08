import { SxProp } from 'theme-ui'
import { AccordionItemButton as RAAccordionItemButtonType } from 'react-accessible-accordion'

declare module 'react-accessible-accordion' {
  export interface AccordionItemButtonType extends RAAccordionItemButtonType {
    sx: SxProp
  }
}
