
const withSerwist = require("@serwist/next").default({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_FIREBASE_API_KEY: "AIzaSyA6UZoE5PzEECIi9RMzap7mKDQHbBMP6vM",
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "studio-2m91f.firebaseapp.com",
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: "studio-2m91f",
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: "studio-2m91f.firebasestorage.app",
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: "906335624864",
    NEXT_PUBLIC_FIREBASE_APP_ID: "1:906335624864:web:788e80c54672843990f3c5"
  },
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

module.exports = withSerwist(nextConfig);
