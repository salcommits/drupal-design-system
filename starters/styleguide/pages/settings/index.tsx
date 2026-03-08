import Head from 'next/head'

import { LayoutBlank } from '@/components/layout-blank'
import { SectionTitle as Title } from '@/components/section/section-title'
import { SectionWrapper } from '@/components/section/section-wrapper'
import { SectionInner } from '@/components/section/section-inner'
import { Button } from '@/base/molecules/buttons/buttons'
import { useContext, useRef, useState } from 'react'
import { Spinner } from 'theme-ui'
import { Label } from '@/base/atoms/typography/typography'
import { useTheme } from '@/theme/theme'
import { toast } from 'react-toastify'
import { IDXStyleguideLoading } from '../_app'
import { motion } from 'framer-motion'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'

export default function SettingsPage() {
  const { theme } = useTheme()
  const choosenFile = useRef<HTMLInputElement>()
  const [filename, setFilename] = useState('theme')
  const [isLoading, , refreshData] = useContext(IDXStyleguideLoading)

  const div = {
    visible: { opacity: 1, transition: { duration: 0.5 } },
    hidden: { opacity: 0 },
  }

  const exportData = async () => {
    const response = await fetch('/api/theme-overrides').then((res) => {
      if (res.ok) {
        refreshData()
        toast('Theme exported!')
        return res
      }
    })
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${filename}.json`
    link.click()
    window.URL.revokeObjectURL(url)
  }

  const importData = async () => {
    if (choosenFile?.current) {
      const fileReader = new FileReader()
      fileReader.readAsText(choosenFile.current.files[0])
      fileReader.onload = async (e) => {
        await fetch('/api/theme-overrides/reset').then(async () => {
          await fetch('/api/theme-overrides', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: e.target.result,
          }).then((res) => {
            if (res.ok) {
              refreshData()
              toast('Theme imported sucessfully!')
            }
          })
        })
      }
    }
  }

  const resetData = async () => {
    await fetch('/api/theme-overrides/reset').then((res) => {
      if (res.ok) {
        refreshData()
        toast('Theme reset!')
      }
    })
  }

  return (
    <LayoutBlank template={false}>
      <Head>
        <title>Settings | IDX Design System Preview </title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      {isLoading ? (
        <Flex styles={{ height: 'calc(100vh - 128px)', width: '100vw' }}>
          <Spinner />
        </Flex>
      ) : (
        <motion.div initial={'hidden'} animate={'visible'} variants={div}>
          <Title title={'Settings'} />
          <SectionWrapper title={'Font configuration'}>
            <ol>
              {Object.keys(theme.fonts).map((font) => (
                <li key={`font-${font}`}>{font}</li>
              ))}
            </ol>
          </SectionWrapper>
          <SectionWrapper title={'Theme configuration'}>
            <SectionInner title={'Import'}>
              <input type="file" name="file" ref={choosenFile} />
              <Button onClick={importData}>Import</Button>
            </SectionInner>
            <SectionInner title={'Export'}>
              <Label>Filename:</Label>
              <input
                type="text"
                onChange={(e) => {
                  setFilename(e.target.value)
                }}
                value={filename}
              />
              <Label>.json</Label>
              <Button onClick={exportData}>Download</Button>
            </SectionInner>
            <SectionInner title={'Reset'}>
              <Button onClick={resetData}>Reset</Button>
            </SectionInner>
          </SectionWrapper>
        </motion.div>
      )}
    </LayoutBlank>
  )
}
