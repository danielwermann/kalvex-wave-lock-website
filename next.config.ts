import type { NextConfig } from "next";

// Endereços do site antigo (WaveLock, em três idiomas) voltam para a página inicial.
const legacy = ["/pt-br", "/en", "/es"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return legacy.flatMap(prefix => [
      { source: prefix, destination: "/", permanent: true },
      { source: `${prefix}/:path*`, destination: "/", permanent: true },
    ]);
  },
};

export default nextConfig;
