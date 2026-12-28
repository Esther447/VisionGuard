import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  images: { qualities: [75, 90] },
  // One address for Google: www.visionguard.digital sends visitors to visionguard.digital.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.visionguard.digital" }],
        destination: "https://visionguard.digital/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
