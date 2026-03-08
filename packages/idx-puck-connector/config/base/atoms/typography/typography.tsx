import * as Typography from '@idx/design-system/base/atoms/typography/typography'
import * as InteractiveTypography from '@idx/design-system/base/atoms/interactive-typography/interactive-typography'

import { ComponentConfig, FieldLabel, usePuck } from '@measured/puck'
import {
  createFluidStyleValue,
  extractNumbersArrayFromFluidStyles,
} from '@idx/design-system/utils/utils'

import { useTheme } from '@idx/design-system/theme/theme'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Column } from '@idx/design-system/base/atoms/grid/column'

import { RangeSlider as Slider } from '@/components/RangeSlider/RangeSlider'
import { Button } from '@/components/Button/Button'
// have to do a local import here as there is a clash with other utils/utils
import { saveThemeOverrides } from '../../../../utils/utils'

// Formatted theme value to radio/select Puck format
const getThemeOptions = (themeProperty) => {
  const options = Object.keys(themeProperty).map((key) => ({
    label: key,
    value: themeProperty[key],
  }))
  return options
}

// Adds a null select option
const optionsWithNullValue = (options) => {
  return [{ label: '- Select -', value: null }, ...options]
}

const getFontFamilies = (theme) =>
  optionsWithNullValue(getThemeOptions(theme.fonts))

const getFontWeights = (theme) => getThemeOptions(theme.fontWeights)

const getTextTransformOptions = () => {
  return optionsWithNullValue([
    { label: 'None', value: 'none' },
    { label: 'Capitalize', value: 'capitalize' },
    { label: 'Uppercase', value: 'uppercase' },
    { label: 'Lowercase', value: 'lowercase' },
  ])
}

const getTextDecorationOptions = () => {
  return optionsWithNullValue([
    { label: 'None', value: 'none' },
    { label: 'Underline', value: 'underline' },
    { label: 'Strikethrough', value: 'line-through' },
    { label: 'Overline', value: 'overline' },
  ])
}

// Render function for the range slider
const rangeSliderFieldRender = ({
  onChange,
  value,
  field,
  type,
  group,
  style,
}) => {
  if (!value) {
    value = getDefaultValue(type, group, style)
  }
  return (
    <FieldLabel label={field.label}>
      <div
        style={{
          display: 'flex',
          gap: '12px',
          fontSize: '12px',
        }}
      >
        {value && `${value[0]}px`}{' '}
        <Slider
          range
          defaultValue={[48, 96]}
          step={4}
          onChange={(e) => onChange(e)}
          min={4}
          max={128}
        />{' '}
        {value && `${value[1]}px`}
      </div>
    </FieldLabel>
  )
}

const getDefaultValue = (
  type: 'text' | 'links',
  group: string,
  style: string,
) => {
  const { theme } = useTheme()
  const defaultValue = extractNumbersArrayFromFluidStyles(
    `${theme[type][group][style].fontSize}`,
  )
  return defaultValue
}

// Main typography Puck configuration
export const getTypographyFields = (
  type: string,
  group: string,
  style: string,
  setIsLoading,
  refreshData,
) => {
  const { theme } = useTheme()

  const fields: ComponentConfig = {
    fields: {
      text: {
        type: 'text',
        label: 'Text',
      },
      properties: {
        type: 'object',
        label: 'Editable properties',
        objectFields: {
          fontFamily: {
            label: 'Font Family',
            type: 'select',
            options: getFontFamilies(theme),
          },
          fontSize: {
            label: 'Font Size',
            type: 'custom',
            render: ({ onChange, value, field }) =>
              rangeSliderFieldRender({
                onChange,
                value,
                field,
                type,
                group,
                style,
              }),
          },
          fontWeight: {
            label: 'Font weight',
            type: 'radio',
            options: getFontWeights(theme),
          },
          textTransform: {
            label: 'Text transform',
            type: 'select',
            options: getTextTransformOptions(),
          },
          textDecoration: {
            label: 'Text decoration',
            type: 'select',
            options: getTextDecorationOptions(),
          },
          lineHeight: {
            label: 'Line height',
            type: 'custom',
            render: ({ onChange, value, field }) =>
              rangeSliderFieldRender({
                onChange,
                value,
                field,
                type,
                group,
                style,
              }),
          },
          save: {
            type: 'custom',
            render: () => {
              const { appState } = usePuck()

              const saveThemeOverrideData = async () => {
                // get properties object from appState
                const properties =
                  appState.data.zones[appState.ui.itemSelector.zone][
                    appState.ui.itemSelector.index
                  ].props?.properties

                if (properties) {
                  if (Object.hasOwn(properties, 'fontSize')) {
                    properties['fontSize'] = createFluidStyleValue(
                      `${properties.fontSize[0]}px`,
                      `${properties.fontSize[1]}px`,
                    )
                  }

                  if (Object.hasOwn(properties, 'lineHeight')) {
                    properties['lineHeight'] = createFluidStyleValue(
                      `${properties.lineHeight[0]}px`,
                      `${properties.lineHeight[1]}px`,
                    )
                  }

                  const themeOverrideData = {
                    [type]: {
                      [group]: {
                        [style]: properties,
                      },
                    },
                  }

                  saveThemeOverrides(
                    themeOverrideData,
                    setIsLoading,
                    refreshData,
                  )
                }
              }
              return (
                <Button onClick={saveThemeOverrideData}>Save properties</Button>
              )
            },
          },
        },
      },
    },
    render: ({ component, properties, text }) => {
      const { theme } = useTheme()

      const styles = {
        fontFamily: properties?.fontFamily,
        fontSize: properties?.fontSize
          ? createFluidStyleValue(
              `${properties.fontSize[0]}px`,
              `${properties.fontSize[1]}px`,
            )
          : theme[type][group][style].fontSize,
        textTransform: properties?.textTransform,
        textDecoration: properties?.textDecoration,
        fontWeight: properties?.fontWeight,
        lineHeight: properties?.lineHeight
          ? createFluidStyleValue(
              `${properties.lineHeight[0]}px`,
              `${properties.lineHeight[1]}px`,
            )
          : theme[type][group][style].lineHeight,
      }

      const TypographyComponent =
        type === 'links'
          ? InteractiveTypography[component]
          : Typography[component]
      const isBold = type === 'text' && group === 'body'
      const TypographyBoldComponent =
        isBold &&
        (type !== 'text'
          ? InteractiveTypography[`${component}Bold`]
          : Typography[`${component}Bold`])
      const isUnderline =
        type === 'text' && group === 'label' && style === 'button'
      const TypographyUnderlineComponent =
        isUnderline &&
        (type !== 'text'
          ? InteractiveTypography[`${component}Underline`]
          : Typography[`${component}Underline`])

      return (
        <>
          <Grid>
            <Column styles={{ py: 'small1', width: '100%' }}>
              <TypographyComponent
                styles={styles}
                text={text}
                variant={type === 'links' ? `${group}.${style}` : undefined}
                href={
                  type === 'links' && component === 'Link' ? '#' : undefined
                }
              >
                {text}
              </TypographyComponent>
            </Column>
          </Grid>
          {isBold && (
            <Grid>
              <Column styles={{ py: 'small1', width: '100%' }}>
                <TypographyBoldComponent
                  styles={{ ...styles, fontWeight: 'bold' }}
                  text={text + ' Bold'}
                >
                  {text} Bold
                </TypographyBoldComponent>
              </Column>
            </Grid>
          )}
          {isUnderline && (
            <Grid>
              <Column styles={{ py: 'small1', width: '100%' }}>
                <TypographyUnderlineComponent
                  styles={{ ...styles, textDecoration: 'underline' }}
                >
                  {text} Underline
                </TypographyUnderlineComponent>
              </Column>
            </Grid>
          )}
        </>
      )
    },
  }

  return fields
}
