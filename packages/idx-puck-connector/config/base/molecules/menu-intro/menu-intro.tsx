import { ComponentConfig } from '@measured/puck'
import { MenuIntro } from '@idx/design-system/base/molecules/menu-intro/menu-intro'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { buttonsField, buttonsRender } from '@/fields/buttons/buttons'

export const menuIntroFields: ComponentConfig = {
  fields: {
    title: {
      label: 'Title',
      type: 'text',
    },
    description: {
      label: 'Content',
      type: 'text',
    },
    buttons: buttonsField(),
  },
  render: ({ title, description, buttons }) => {
    return (
      <Grid>
        <Column width={[3]}>
          <MenuIntro title={title} description={description}>
            {buttonsRender(buttons)}
          </MenuIntro>
        </Column>
      </Grid>
    )
  },
}
