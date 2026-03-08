import { Container, ThemeUIStyleObject } from 'theme-ui'
import { ReactNode } from 'react'
import { HeadlineM } from '@idx/design-system/base/atoms/typography/typography'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'

export function SectionInner({
  title,
  styles,
  children,
  fullWidth,
}: {
  title: string
  styles?: ThemeUIStyleObject
  children: ReactNode
  fullWidth?: boolean
}) {
  return (
    <>
      <Grid styles={{ pt: 'small2', pb: 'small2', ...styles }}>
        <Column>
          <HeadlineM id={title.toLowerCase().replace(' ', '-')}>
            {title}
          </HeadlineM>
        </Column>
      </Grid>
      <Container variant={fullWidth ? 'full' : 'container'}>
        {children}
      </Container>
    </>
  )
}
