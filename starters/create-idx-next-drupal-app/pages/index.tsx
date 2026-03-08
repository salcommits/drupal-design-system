import Head from 'next/head'
import { GetStaticPropsResult } from 'next'
import { DrupalNode } from 'next-drupal'

import { drupal } from '@idx/next-drupal-connector/lib/drupal'
import { Layout } from '@idx/next-drupal-connector/components/layout'
import { TextLink } from '@/base/molecules/buttons/buttons'

interface IndexPageProps {
  nodes: DrupalNode[]
}

export default function IndexPage({ nodes }: IndexPageProps) {
  return (
    <Layout>
      <Head>
        <title>Next.js for Drupal</title>
        <meta
          name="description"
          content="A Next.js site powered by a Drupal backend."
        />
      </Head>
      <div>
        <h1 className="mb-10 text-6xl font-black">Latest Articles.</h1>
        {nodes?.length ? (
          nodes.map((node) => (
            <TextLink key={node.id} href={node.path.alias}>
              {node.title}
            </TextLink>
          ))
        ) : (
          <p className="py-4">No nodes found</p>
        )}
      </div>
    </Layout>
  )
}

export async function getStaticProps(
  context,
): Promise<GetStaticPropsResult<IndexPageProps>> {
  const nodes = await drupal.getResourceCollectionFromContext<DrupalNode[]>(
    'node--bricky',
    context,
    {
      params: {
        'filter[status]': 1,
        'fields[node--bricky]': 'title,path,uid,created',
        include: 'uid',
        sort: '-created',
      },
    },
  )

  return {
    props: {
      nodes,
    },
  }
}
