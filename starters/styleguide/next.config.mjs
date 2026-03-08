/** @type {import('next').NextConfig} */

const nextConfig = {
  transpilePackages: ['@idx/design-system', '@idx/puck-connector'],
  webpack: (config) => {
    config.watchOptions = {
      aggregateTimeout: 200,
      poll: 1000,
      ignored: '**/node_modules',
    }
    return config
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
}

export default nextConfig
