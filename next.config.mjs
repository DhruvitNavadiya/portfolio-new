// next.config.mjs

/* @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Lets a project picture grow into its case study
  experimental: { viewTransition: true },
};

export default nextConfig