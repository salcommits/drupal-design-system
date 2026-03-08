import { GetStaticPathsResult, GetStaticPropsResult } from 'next'
import Head from 'next/head'
import { DrupalNode } from 'next-drupal'

import { drupal } from '@idx/next-drupal-connector/lib/drupal'
import { NodeBricky } from '@idx/next-drupal-connector/components/content-types/node--bricky'
import { NodeBasicPage } from '@idx/next-drupal-connector/components/content-types/node--basic-page'
import { Layout } from '@idx/next-drupal-connector/components/layout'

const RESOURCE_TYPES = ['node--page', 'node--bricky']

interface NodePageProps {
  resource: DrupalNode
}

export default function NodePage({ resource }: NodePageProps) {
  if (!resource) return null

  return (
    <Layout>
      <Head>
        <title>{resource.title}</title>
        <meta name="description" content="A Next.js site powered by Drupal." />
      </Head>
      {resource.type === 'node--page' && <NodeBasicPage node={resource} />}
      {resource.type === 'node--bricky' && <NodeBricky node={resource} />}
    </Layout>
  )
}

export async function getStaticPaths(context): Promise<GetStaticPathsResult> {
  return {
    paths: await drupal.getStaticPathsFromContext(RESOURCE_TYPES, context),
    fallback: 'blocking',
  }
}

export async function getStaticProps(
  context,
): Promise<GetStaticPropsResult<NodePageProps>> {
  const path = await drupal.translatePathFromContext(context)

  if (!path) {
    return {
      notFound: true,
    }
  }

  const type = path.jsonapi.resourceName

  let params = {}
  if (type === 'node--bricky') {
    params = {
      include: 'uid',
    }
  }

  const resource = await drupal.getResourceFromContext<DrupalNode>(
    path,
    context,
    {
      params,
    },
  )

  // At this point, we know the path exists and it points to a resource.
  // If we receive an error, it means something went wrong on Drupal.
  // We throw an error to tell revalidation to skip this for now.
  // Revalidation can try again on next request.
  if (!resource) {
    throw new Error(`Failed to fetch resource: ${path.jsonapi.individual}`)
  }

  // If we're not in preview mode and the resource is not published,
  // Return page not found.
  if (!context.preview && resource?.status === false) {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      resource,
    },
  }
}
