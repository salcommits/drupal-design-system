const accordionIndividualBase = {
  cursor: 'pointer',
}

const accordionIndividualHeading = {
  py: 'small1',
  px: 'medium3',
  borderTop: `1px solid`,
  borderBottom: `1px solid`,
  width: '100%',
}

export const accordionIndividual = {
  'accordion-header-light': {
    ...accordionIndividualBase,
    '.accordion-header': {
      ...accordionIndividualHeading,
      borderColor: 'base.1',
    },
    '.accordion-header h5, .accordion-header h6': {
      color: 'base.2',
    },
    '.accordion-header:hover h5, .accordion-header:hover h6': {
      color: 'base.1',
    },
    '.accordion-header.active h5, .accordion-header.active h6': {
      color: 'base.1',
    },
  },
  'accordion-header-dark': {
    ...accordionIndividualBase,
    '.accordion-header': {
      ...accordionIndividualHeading,
      borderColor: 'base.5',
    },
    '.accordion-header h5, .accordion-header h6': {
      color: 'base.3',
    },
    '.accordion-header:hover h5, .accordion-header:hover h6': {
      color: 'base.5',
    },
    '.accordion-header.active h5, .accordion-header.active h6': {
      color: 'base.5',
    },
  },
}
