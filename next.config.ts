import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old pages point to where their content lives now.
  async redirects() {
    return [
      { source: "/livestreams", destination: "/work#live", permanent: true },
      { source: "/about", destination: "/studio", permanent: true },
      { source: "/contact", destination: "/enquire", permanent: true },
    ];
  },
};

export default nextConfig;
