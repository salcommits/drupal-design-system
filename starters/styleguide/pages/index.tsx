import Head from 'next/head'
import { motion } from 'framer-motion'
import { LayoutIndex } from '@/components/layout-index'
import menuLinks from '@/components/config/menu-links.json'
import { Column } from '@idx/design-system/base/atoms/grid/column'
import { Grid } from '@idx/design-system/base/atoms/grid/grid'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { Link } from '@idx/design-system/base/atoms/interactive-typography/interactive-typography'
import { SimpleLinkButton } from '@idx/design-system/base/molecules/buttons/buttons'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import { Image } from '@idx/design-system/base/atoms/image/Image'
import {
  DisplayL,
  HeadlineL,
} from '@idx/design-system/base/atoms/typography/typography'
import { useEffect, useState } from 'react'

export default function IndexPage() {
  // Transitions
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    setTimeout(() => {
      setLoaded(true)
    }, 1000)
  }, [])
  const div = {
    visible: { opacity: 1, transition: { duration: 1.5, delay: 1 } },
    hidden: { opacity: 0 },
  }
  const image = {
    visible: { opacity: 1, scale: 1, transition: { duration: 1, delay: 0.5 } },
    hidden: { opacity: 0, scale: 1.1 },
  }

  const button = {
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, delay: 2.5 },
    },
    hover: {
      opacity: 1,
      scale: 1.2,
      transition: { duration: 0.5, delay: 0 },
    },
    hidden: { opacity: 0, scale: 1.9 },
    exit: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, delay: 0 }, // Adjust the delay as needed
    },
  }
  const list = {
    visible: {
      opacity: 1,
      transition: {
        when: 'beforeChildren',
        staggerChildren: 0.1,
        delay: 1,
      },
    },
    hidden: { opacity: 0 },
  }
  const item = {
    visible: { opacity: 1, x: 0 },
    hidden: { opacity: 0, x: -10 },
  }

  return (
    <>
      <Head>
        <title>Home | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <LayoutIndex>
        <Grid>
          <Column offset={[0, 3, 1, 1]} width={[12, 6, 3, 3]}>
            <motion.div initial="hidden" animate="visible" variants={image}>
              <Image
                src="/assets/images/idx-ds-logo.svg"
                alt="IDX Design System logo"
                ratio={1}
              />
            </motion.div>

            <DisplayL styles={{ display: 'none' }}>
              Welcome to the IDX Design System
            </DisplayL>
          </Column>
          <Column offset={[0, 0, 2, 3]} width={[12, 12, 5, 4]}>
            <motion.div initial="hidden" animate="visible" variants={div}>
              <Div
                styles={{
                  background: 'tints.dark.50',
                  padding: 'small1',
                  borderRadius: 'medium',
                }}
              >
                <HeadlineL color="base.5">Contents</HeadlineL>
                <motion.ul
                  sx={{ listStyle: 'none', pl: 0 }}
                  initial="hidden"
                  animate="visible"
                  variants={list}
                >
                  {menuLinks.map((link, index) => {
                    return (
                      <Div styles={{ py: 'small3' }}>
                        <motion.li variants={item}>
                          <Link
                            href={link.url}
                            text={link.title}
                            variant="body.l"
                            styles={{ color: 'base.5' }}
                          />
                        </motion.li>
                        {link.children && (
                          <ul sx={{ listStyle: 'none' }}>
                            {link.children.map((link, count) => {
                              return (
                                <motion.li
                                  sx={{ color: 'base.5', pt: 'small4' }}
                                  variants={item}
                                >
                                  ↳ {count + 1}.{' '}
                                  <Link
                                    href={link.url}
                                    text={link.title}
                                    variant="body.m"
                                    styles={{ color: 'base.5' }}
                                  />{' '}
                                  -&gt;
                                </motion.li>
                              )
                            })}
                          </ul>
                        )}
                        {index < menuLinks.length - 1 && (
                          <Div
                            styles={{
                              borderBottom: '2px solid',
                              borderColor: 'base.5',
                              mt: 'small2',
                              width: '120px',
                            }}
                          />
                        )}
                      </Div>
                    )
                  })}
                </motion.ul>
              </Div>
            </motion.div>

            <Flex styles={{ pt: 'small1' }}>
              <motion.div
                initial="hidden"
                animate={loaded ? 'exit' : 'visible'}
                whileHover="hover"
                variants={button}
              >
                <SimpleLinkButton href="/atoms">Get started</SimpleLinkButton>
              </motion.div>
            </Flex>
          </Column>
        </Grid>
      </LayoutIndex>
    </>
  )
}
