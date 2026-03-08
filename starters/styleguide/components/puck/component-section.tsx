import { PreviewBox } from '@/components/preview-box'
import { ComponentConfig, DropZone } from '@measured/puck'
import { Container } from 'theme-ui'

export const sectionFields: ComponentConfig = {
  fields: {
    padding: {
      type: 'radio',
      label: 'Added spacing',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false },
      ],
    },
  },
  resolveData: async ({ props }) => {
    return {
      readOnly: {
        'styling.backgroundColor': props.darkMode == 'no' ? true : false,
      },
    }
  },
  defaultProps: {
    color: 'base.5',
    darkModeColor: 'base.1',
    title: '',
  },
  render: ({ width, padding, styling }) => {
    return (
      <PreviewBox
        padding={padding}
        styles={{
          bg: styling?.backgroundColor ? styling.backgroundColor : 'base.5',
        }}
      >
        <Container variant={width}>
          <DropZone zone="default" />
        </Container>
      </PreviewBox>
    )
  },
}
