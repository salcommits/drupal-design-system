import { NextApiRequest, NextApiResponse } from 'next'

import { drupal } from '@idx/next-drupal-connector/lib/drupal'

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse,
) {
  return await drupal.preview(request, response)
}
