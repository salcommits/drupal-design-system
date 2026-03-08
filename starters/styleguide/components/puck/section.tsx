import { SectionWrapper } from '@/components/section/section-wrapper'
import { PreviewBox } from '@/components/preview-box'
import { ComponentConfig, DropZone } from '@measured/puck'
import { colorField } from '@idx/puck-connector/fields/color/color'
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
    styling: {
      type: 'object',
      label: 'Styling options',
      objectFields: {
        light: {
          label: 'Light',
          type: 'object',
          objectFields: {
            backgroundColor: {
              ...colorField,
              label: 'Background color',
            },
          },
        },
        dark: {
          type: 'object',
          label: 'Dark',
          objectFields: {
            backgroundColor: {
              ...colorField,
              label: 'Background color (dark)',
            },
          },
        },
      },
    },
  },
  resolveData: async ({ props }) => {
    return {
      readOnly: {
        'styling.dark.backgroundColor': props.darkMode == 'no' ? true : false,
      },
    }
  },
  defaultProps: {
    color: 'base.5',
    darkModeColor: 'base.1',
    title: '',
  },
  render: ({ title, darkMode, width, padding, styling }) => {
    return (
      <SectionWrapper title={title} fullWidth>
        <PreviewBox
          padding={padding}
          styles={{
            bg: styling?.light?.backgroundColor
              ? styling.light.backgroundColor
              : 'base.5',
          }}
        >
          <Container variant={width}>
            <DropZone zone={'light'} />
          </Container>
        </PreviewBox>
        {darkMode !== 'no' ? (
          <PreviewBox
            padding={padding}
            styles={{
              bg: styling?.dark?.backgroundColor
                ? styling.dark.backgroundColor
                : 'base.1',
            }}
          >
            <Container variant={width}>
              <DropZone zone={'dark'} />
            </Container>
          </PreviewBox>
        ) : null}
      </SectionWrapper>
    )
  },
}
