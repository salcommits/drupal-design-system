import Image from 'next/image'
import Link from 'next/link'
import { BodyM } from '@idx/design-system/base/atoms/typography/typography'
import { HTMLAttributes } from 'react'
import {
  DOMNode,
  domToReact,
  Element,
  HTMLReactParserOptions,
} from 'html-react-parser'
import parse from 'html-react-parser'

import { isRelative } from '@idx/design-system/utils/utils'

const isElement = (domNode: DOMNode): domNode is Element =>
  domNode.type === 'tag'

const options: HTMLReactParserOptions = {
  /*
   * If `undefined` is returned from this `replace` function, nothing is changed and the given DOMNode is rendered as usual.
   * But if anything else is returned, that value replaces the original value.
   * For starters, return `null` to remove it, or some other component to replace it.
   */
  replace: (domNode) => {
    if (!isElement(domNode)) return

    switch (domNode.name) {
      case 'img': {
        const { src, alt, width = 100, height = 100 } = domNode.attribs

        const numberWidth = Number(width)
        const numberHeight = Number(height)

        if (isRelative(src)) {
          return (
            <Image
              src={`${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}${src}`}
              width={numberWidth}
              height={numberHeight}
              alt={alt}
            />
          )
        }
        break
      }

      case 'a': {
        const { href } = domNode.attribs

        if (href && isRelative(href)) {
          return (
            <Link href={href}>{domToReact(domNode.children, options)}</Link>
          )
        }
        break
      }

      case 'p': {
        return (
          <BodyM styles={{ py: 'small2' }}>
            {domToReact(domNode.children, options)}
          </BodyM>
        )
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

export function Body({ html, ...props }: FormattedTextProps) {
  return <div {...props}>{parse(html, options)}</div>
}
