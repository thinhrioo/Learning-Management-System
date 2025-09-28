/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["images.unsplash.com"],
    formats: ["image/webp", "image/avif"],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  typescript: {
    ignoreBuildErrors: true, // tạm thời bỏ qua lỗi TS
  },
  eslint: {
    ignoreDuringBuilds: true, // tạm thời bỏ qua lỗi ESLint
  },
};

module.exports = nextConfig;
