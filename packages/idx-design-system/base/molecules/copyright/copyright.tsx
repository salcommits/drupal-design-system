import { Div } from '@/base/atoms/grid/div'
import { BodyXs } from '@/base/atoms/typography/typography'
import { ReactNode } from 'react'

export const Copyright = ({ children }: { children: ReactNode }) => {
  const year = new Date().getFullYear()
  return (
    <Div variant={'copyright.base'}>
      <BodyXs>{`© ${year} ${children}`}</BodyXs>
    </Div>
  )
}
