import type { NextConfig } from "next";

const wixRedirects: [string, string][] = [
  ["/blank", "/about"],
  ["/blank-1", "/services/flooring"],
  ["/blank-2", "/projects"],
  ["/blank-3", "/services/general-contracting"],
  ["/blank-4", "/services/roofing"],
  ["/blank-5", "/contact"],
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 85],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      ...wixRedirects.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...wixRedirects.map(([source, destination]) => ({ source: `/es${source}`, destination: `/es${destination}`, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
