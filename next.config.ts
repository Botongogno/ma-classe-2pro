
import type {NextConfig} from 'next';
const { withSerwist } = require("@serwist/next");

const serwistConfig = withSerwist({
  // Note: This is only an example. If you use a different cache strategy,
  // replace this with your own service worker file.
  //
  // If you don't need a custom service worker, set this to undefined.
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
});


const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default serwistConfig(nextConfig);
