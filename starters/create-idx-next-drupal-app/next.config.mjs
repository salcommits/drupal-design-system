/** @type {import('next').NextConfig} */

const nextConfig = {
  images: {
    domains: [process.env.NEXT_IMAGE_DOMAIN],
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },

  transpilePackages: ['@idx/design-system', '@idx/next-drupal-connector'],
}

export default nextConfig
