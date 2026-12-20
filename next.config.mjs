/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/lv", destination: "/", permanent: true },
      { source: "/lv/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
