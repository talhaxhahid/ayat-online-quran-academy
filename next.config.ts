import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ayatonlinequranacademy.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/benefits-of-learning-the-quran-online",
        destination: "/blogs/benefits-of-learning-the-quran-online",
        permanent: true,
      },
      {
        source: "/effective-tips-for-memorizing-the-quran",
        destination: "/blogs/effective-tips-for-memorizing-the-quran",
        permanent: true,
      },
      {
        source: "/why-is-tajweed-important-in-quran-recitation",
        destination: "/blogs/why-is-tajweed-important-in-quran-recitation",
        permanent: true,
      },
      {
        source: "/how-to-start-learning-the-quran-for-beginners",
        destination: "/blogs/how-to-start-learning-the-quran-for-beginners",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
