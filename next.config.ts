import type { NextConfig } from 'next'

const config: NextConfig = {
  // Plain HTML files, so the site runs on Vercel, cPanel or any other host.
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
}
export default config
