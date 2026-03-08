import { ReactElement, ReactNode } from 'react'
import { IntroText as IntroTextElement } from '@idx/design-system/base/molecules/intro-text/intro-text'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { DynamicHeadingStyleType } from '@idx/design-system/base/atoms/typography/typography'
import { Div } from '@idx/design-system/base/atoms/grid/div'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

export type IntroTextType = {
  sectionTitle?: string
  mainTitle?: TitleProps
  body?: ReactElement
  variation?: string
  children?: ReactNode
}

export const IntroText = ({
  sectionTitle,
  mainTitle,
  body,
  variation = 'left',
  children,
}: IntroTextType) => {
  return (
    <Grid>
      <Column width={[12, 12, 6]} offset={[0, 0, 3]}>
        <Div variant={`intro-text-${variation}`}>
          <IntroTextElement
            sectionTitle={sectionTitle}
            mainTitle={mainTitle}
            body={body}
          >
            {children}
          </IntroTextElement>
        </Div>
      </Column>
    </Grid>
  )
}
