import { Fields } from '@measured/puck'

export const urlFields: Fields = {
  title: {
    label: 'Link title',
    type: 'text',
  },
  url: {
    label: 'Link url',
    type: 'text',
  },
  target: {
    label: 'Link target',
    type: 'radio',
    options: [
      { label: 'New window', value: '_blank' },
      { label: 'Same window', value: '_self' },
    ],
  },
}
