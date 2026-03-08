import { Box } from 'theme-ui'
import { DisplayL } from '@idx/design-system/base/atoms/typography/typography'
import { Icon } from '@idx/design-system/base/atoms/icons/icons'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'

export function SectionTitle({
  title,
  figmaLink,
}: {
  title: string
  figmaLink?: string
}) {
  return (
    <Grid>
      <Column>
        <Box sx={{ py: 'large1' }}>
          <DisplayL as="h1">{title}</DisplayL>&nbsp;&nbsp;
          {figmaLink ? (
            <a href={figmaLink} target="_blank">
              <Icon
                name="figma"
                mode="dark"
                height={45}
                width={45}
                styles={{ display: 'inline-flex' }}
              />
            </a>
          ) : null}
        </Box>
        <hr />
      </Column>
    </Grid>
  )
}
