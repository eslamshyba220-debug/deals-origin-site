/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: '.next_new', // ده السطر اللي هيحل مشكلة الـ Access Denied ويشغل السيرفر فوراً
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**',
      },
    ],
  },
};

export default nextConfig;