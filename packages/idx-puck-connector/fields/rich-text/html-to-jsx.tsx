import {
  BodyM,
  BodyMBold,
} from '@idx/design-system/base/atoms/typography/typography'
import { HTMLAttributes } from 'react'
import {
  DOMNode,
  domToReact,
  Element,
  HTMLReactParserOptions,
} from 'html-react-parser'
import parse from 'html-react-parser'

const isElement = (domNode: DOMNode): domNode is Element =>
  domNode.type === 'tag'

const options: HTMLReactParserOptions = {
  replace: (domNode) => {
    if (!isElement(domNode)) return

    switch (domNode.name) {
      case 'p': {
        return <BodyM>{domToReact(domNode.children, options)}</BodyM>
      }

      case 'strong': {
        return <BodyMBold>{domToReact(domNode.children, options)}</BodyMBold>
      }

      case 'input': {
        if (domNode.attribs.value === '') {
          delete domNode.attribs.value
        }

        return domNode
      }

      default: {
        return undefined
      }
    }
  },
}

interface FormattedTextProps extends HTMLAttributes<HTMLDivElement> {
  html: string
}

export function HtmlToJsx({ html, ...props }: FormattedTextProps) {
  return <div {...props}>{parse(html, options)}</div>
}
