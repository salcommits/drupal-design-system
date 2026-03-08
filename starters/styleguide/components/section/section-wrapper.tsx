import { ReactNode, useEffect, useState } from 'react'
import { Box, Container, ThemeUIStyleObject } from 'theme-ui'
import { DisplayS } from '@idx/design-system/base/atoms/typography/typography'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCopyToClipboard } from '@uidotdev/usehooks'
import { CopyLinkButton } from '@idx/design-system/base/molecules/buttons/buttons'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import { Column } from '@idx/design-system/base/atoms/grid/column'

export function SectionWrapper({
  title,
  styles,
  children,
  bottom = true,
  fullWidth,
}: {
  title: string
  styles?: ThemeUIStyleObject
  children: ReactNode
  bottom?: boolean
  fullWidth?: boolean
}) {
  const pathname = usePathname()
  const [copyLink, setCopyLink] = useState('#')
  const id = title.toLowerCase().replaceAll(':', '').replaceAll(' ', '-')

  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : ''

    setCopyLink(`${origin}${pathname}#${id}`)
  }, [])

  const [copiedText, copyToClipboard] = useCopyToClipboard()
  const hasCopiedText = Boolean(copiedText)

  return (
    <>
      <Grid>
        <Column>
          <Flex
            styles={{
              pt: 'medium2',
              pb: 'small1',
              display: 'flex',
              gap: 'small3',
              justifyContent: 'flex-start',
              ...styles,
              '&:hover button': {
                display: 'block',
              },
              '> button': {
                display: 'none',
              },
            }}
          >
            <Link href={copyLink}>
              <DisplayS id={id}>{title}</DisplayS>
            </Link>
            <CopyLinkButton
              variant="tertiary"
              onClick={() => copyToClipboard(copyLink)}
            >
              {hasCopiedText ? 'Copied!' : 'Copy'}
            </CopyLinkButton>
          </Flex>
        </Column>
      </Grid>
      <Container variant={fullWidth ? 'full' : 'container'}>
        {children}
      </Container>
      {bottom && (
        <Box sx={{ pt: 'large1', ...styles }}>
          <hr />
        </Box>
      )}
    </>
  )
}
