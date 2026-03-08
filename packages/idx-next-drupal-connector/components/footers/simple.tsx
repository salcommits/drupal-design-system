import { Container } from 'theme-ui'

import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'

export const FooterSimple = ({
  copyright = 'Copyright Text',
  // menu = { link1: { '/test': { target: '_blank' } } },
  // social = { fb: 'test' },
}) => {
  const year = new Date().getFullYear()
  return (
    <footer sx={{ bg: 'white', py: 5 }}>
      <Container>
        <Grid>
          <Column
            styles={{
              textAlign: ['center', 'left'],
            }}
            width={[12, 6, 2]}
          >
            &copy; Copyright {year} {copyright}
          </Column>
          <Column
            styles={{
              textAlign: ['center', 'right', 'center'],
            }}
            width={[12, 6, 8]}
          >
            menu
          </Column>
          <Column
            styles={{
              textAlign: ['center', null, 'right'],
            }}
            width={[12, 12, 2]}
          >
            socials
          </Column>
        </Grid>
      </Container>
    </footer>
  )
}
