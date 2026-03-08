import { Container } from 'theme-ui'
import { useTheme } from '@idx/design-system/theme/theme'
import { AccordionItem } from '@idx/design-system/base/molecules/accordion-individual/accordion-item'

export function DebugInfo() {
  const { theme } = useTheme()
  const renderedTheme = theme

  // Compute tint values
  if (theme.rawColors.hasOwnProperty('tints')) {
    Object.entries(theme.rawColors.tints).forEach((entry) => {
      const [label, tintsObj] = entry
      Object.entries(tintsObj).forEach((entry) => {
        const [percent] = entry
        const hex = theme.rawColors.tints[label][percent]
        if (typeof hex === 'function') {
          renderedTheme.rawColors.tints[label][percent] = hex({ theme })
        }
      })
    })
  }
  return (
    <Container sx={{ pt: 'large1' }}>
      <AccordionItem
        active={false}
        title={'Theme JSON'}
        heading={{ level: 'h5', size: 'm' }}
      >
        <pre
          dangerouslySetInnerHTML={{ __html: JSON.stringify(theme, null, 2) }}
        />
      </AccordionItem>
    </Container>
  )
}
