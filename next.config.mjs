/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: process.env.BASEPATH,
  redirects: async () => {
    return [
      {
        source: '/',
        destination: '/home',
        permanent: true,
        locale: false
      }
    ]
  },
  webpack(config) {
    // Add @svgr/webpack to handle SVG imports as React components
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            // You can customize options here if needed
          }
        }
      ]
    })
    return config
  }
}

export default nextConfig
