import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  compiler: {
    styledComponents: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  experimental: { staleTimes: { dynamic: 30 } } // I added this because I do not like the suspense running every single time
};

export default nextConfig;
