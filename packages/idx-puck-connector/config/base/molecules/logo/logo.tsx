import { ComponentConfig } from '@measured/puck'
import { Logo } from '@idx/design-system/base/molecules/logo/logo'

export const logoFields: ComponentConfig = {
  fields: {
    height: {
      label: 'Height',
      type: 'number',
    },
    width: {
      label: 'Width',
      type: 'number',
    },
    ext: {
      label: 'Extension',
      type: 'select',
      options: [
        { label: 'SVG', value: 'svg' },
        { label: 'PNG', value: 'png' },
      ],
    },
    alt: {
      label: 'Alternative text',
      type: 'text',
    },
  },
  render: ({ mode, height, width, ext, alt }) => {
    return (
      <Logo mode={mode} height={height} width={width} ext={ext} alt={alt} />
    )
  },
}
