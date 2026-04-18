/** @type {import('next').NextConfig} */
const nextConfig = {
  // رجعنا المسار للأصل عشان Vercel و Turbo يشوفوه صح
  distDir: '.next', 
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