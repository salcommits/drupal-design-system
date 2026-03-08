import '@measured/puck/dist/index.css'
import { Spinner } from 'theme-ui'
import { useBreakpointIndex } from '@theme-ui/match-media'
import { Data, Puck, Render } from '@measured/puck'
import { motion } from 'framer-motion'
import { useContext, useEffect, useRef, useState } from 'react'
import { Button } from '@idx/puck-connector/components/Button/Button'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import { IDXStyleguideLoading } from '@/pages/_app'
import { LayoutBlank } from '@/components/layout-blank'

export const Preview = ({ config, initialData, template = false }) => {
  const [isLoading] = useContext(IDXStyleguideLoading)
  const breakpointIndex = useBreakpointIndex()
  const data = useRef<Data>(initialData)
  const [edit, setEdit] = useState(false)
  const [curComponent, setCurComponent] = useState(null)
  const togglePuck = () => {
    localStorage.setItem('puck_enabled', JSON.stringify(!edit))
    setEdit(!edit)
  }

  const div = {
    visible: { opacity: 1, transition: { duration: 0.5 } },
    hidden: { opacity: 0 },
  }

  useEffect(() => {
    const enabled = JSON.parse(localStorage.getItem('puck_enabled'))
    if (enabled) {
      setEdit(enabled)
    }
  }, [])

  return (
    <LayoutBlank template={template}>
      {isLoading ? (
        <Flex styles={{ height: 'calc(100vh - 128px)', width: '100vw' }}>
          <Spinner />
        </Flex>
      ) : (
        <motion.div initial={'hidden'} animate={'visible'} variants={div}>
          {breakpointIndex > 1 && edit ? (
            <Puck
              config={config}
              data={data.current}
              onChange={(updateData) => {
                updateData !== initialData ? (data.current = updateData) : null
              }}
              overrides={{
                fields: ({ children, itemSelector }) => {
                  useEffect(() => {
                    if (itemSelector?.zone === 'default-zone') {
                      setCurComponent(
                        data.current.content[itemSelector.index].type,
                      )
                    }
                    if (
                      itemSelector?.zone &&
                      itemSelector?.zone !== 'default-zone'
                    ) {
                      const currentSectionId = itemSelector.zone.split(':')[0]
                      const currentType = data.current.content.filter(
                        (section) => section.props.id === currentSectionId,
                      )[0].props.title
                      setCurComponent(currentType)
                    }
                    if (itemSelector === null) {
                      setCurComponent(null)
                    }
                  }, [itemSelector])

                  return <div>{children}</div>
                },
              }}
              onPublish={() => {}}
            >
              <Puck.Preview />
              <div
                style={{
                  position: 'fixed',
                  right: '0px',
                  width: '288px',
                  top: '128px',
                  zIndex: 100,
                  height: 'calc(100% - 129px)',
                  paddingBottom: '70px',
                  background: 'var(--puck-color-white)',
                  borderLeft: '1px solid var(--puck-color-grey-8)',
                  borderTop: '1px solid var(--puck-color-grey-8)',
                  display: 'flex',
                  flexDirection: 'column',
                  gridArea: 'right',
                  overflowY: 'auto',
                }}
              >
                {curComponent !== null && (
                  <div
                    style={{
                      padding: '16px',
                      borderBottom: '1px solid var(--puck-color-grey-8)',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        color: 'var(--puck-color-black)',
                        fontFamily: 'var(--puck-font-stack)',
                        fontWeight: 700,
                        margin: 0,
                      }}
                    >
                      {curComponent}
                    </span>
                  </div>
                )}
                <Puck.Fields />
              </div>
            </Puck>
          ) : (
            <Render config={config} data={data.current} />
          )}
          {breakpointIndex > 1 && (
            <Div
              styles={{
                position: 'fixed',
                bottom: 'small2',
                right: 'small2',
                zIndex: 1000,
              }}
            >
              <Button onClick={() => togglePuck()}>
                {!edit ? 'Edit' : 'Exit editing'}
              </Button>
            </Div>
          )}
        </motion.div>
      )}
    </LayoutBlank>
  )
}
