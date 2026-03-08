const quoteTextBase = {
  '.quote-text': {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: 'small1',
  },
  '.quote-position-left': {
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  '.quote-position-center': {
    alignItems: 'center',
    textAlign: 'center',
  },
  '.quote-text-author': {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: 'xsmall2',
  },
}

export const quoteTextStyles = {
  'quote-text-light': {
    ...quoteTextBase,
    '.quote-text-quote span, .quote-text-author *': {
      color: 'base.1',
    },
  },
  'quote-text-dark': {
    ...quoteTextBase,
    '.quote-text-quote span, .quote-text-author *': {
      color: 'base.5',
    },
  },
}
