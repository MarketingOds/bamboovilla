/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bamboosahihai.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
