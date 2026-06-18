/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.tibia.com" },
      { protocol: "https", hostname: "**.ytimg.com" },
      { protocol: "https", hostname: "static.tibia.com" },
    ],
  },
};

export default nextConfig;
