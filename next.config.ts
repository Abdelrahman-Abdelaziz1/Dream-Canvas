/*import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  images:{
    remotePatterns:[
      {
        protocol: "https",
        hostname: "replicate.delivery"
      },
      {
        protocol: "https",
        hostname: "vkpfkkkgpvdiluovhige.supabase.co"
      }
    ]
  }
};

export default nextConfig;*/
/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // This allows production builds to successfully complete even if
    // your project has type errors.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;