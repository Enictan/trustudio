import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old pages point to where their content lives now.
  async redirects() {
    return [
      { source: "/weddings", destination: "/work#wedding", permanent: true },
      { source: "/livestreams", destination: "/work#live", permanent: true },
      { source: "/about", destination: "/#crew", permanent: true },
      { source: "/contact", destination: "/#enquire", permanent: true },
    ];
  },
};

export default nextConfig;
