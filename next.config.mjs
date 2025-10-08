/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
       {
        protocol: "https",
        hostname: "admin.baztel.co",
        pathname: "/images/**",
      },
       {
        protocol: "http",
        hostname: "localhost",
        pathname: "/images/**",
        port: "8000",
      },
      {
        protocol: "https",
        hostname: "admin.baztel.co",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "esim.itechnolabs.tech",
        pathname: "/images/**",
      },
    ]},
  async headers() {
    return [
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, proxy-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
