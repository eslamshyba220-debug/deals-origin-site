/** @type {import('next').NextConfig} */
const nextConfig = {
  // رجعنا المسار للأصل عشان Vercel و Turbo يشوفوه صح
  distDir: '.next', 
  allowedDevOrigins: ['localhost', '127.0.0.1'],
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