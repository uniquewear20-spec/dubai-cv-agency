/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  trailingSlash: true,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/templates-new/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, must-revalidate",
          },
        ],
      },
      {
        // Product images for the Gumroad listings; readable from gumroad.com so they can be uploaded there.
        source: "/gumroad/:file*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "https://gumroad.com" }],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      {
        // Ophrys (the couture shop): its script and style files carry a fingerprint in their names, so a browser can keep them.
        source: "/showcase/ophrys/assets/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Its pictures and fonts keep their names when replaced: used at once from the browser, checked again after a day.
        source: "/showcase/ophrys/:kind(media|fonts|stage)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
      {
        // NOMAD's pictures, the same way.
        source: "/showcase/nomad/img/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
      {
        // Vivagno's pictures, fonts, scripts and styles, the same way.
        source: "/showcase/vivagno/:kind(images|fonts|assets)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
    ];
  },
};

export default nextConfig;