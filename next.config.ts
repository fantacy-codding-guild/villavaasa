import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Dev only: lets a phone on the same Wi-Fi open the dev server by IP (e.g. http://192.168.0.2:3000).
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    qualities: [60, 65, 70, 75],
  },
  // The tour's own page opens inside the site; on its own in search results it would have no menu or booking link.
  async headers() {
    return [{ source: "/tour/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  // 360° tour: our branded files are in public/tour (npm run tour); everything else (photo tiles, previews,
  // fonts) comes from Turiya's hosted copy, proxied so the browser sees one origin. Only used when no
  // file in public/tour matches.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [{ source: "/tour/:path*", destination: "https://www.turiya.co/360/VillaVaasa/:path*" }],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
