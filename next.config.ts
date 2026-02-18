import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
      },
    ],
  },
  productionBrowserSourceMaps: false,
  async redirects() {
    return [
      // Redirect tastico.in (any) -> https://www.tastico.co.in
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.tastico.in',
          },
        ],
        destination: 'https://www.tastico.co.in/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'tastico.in',
          },
        ],
        destination: 'https://www.tastico.co.in/:path*',
        permanent: true,
      },
      // Redirect tastico.co.in (non-www) -> https://www.tastico.co.in
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'tastico.co.in',
          },
        ],
        destination: 'https://www.tastico.co.in/:path*',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
