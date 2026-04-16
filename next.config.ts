import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "thumbnail.coupangcdn.com" },
      { protocol: "https", hostname: "img1.coupangcdn.com" },
      { protocol: "https", hostname: "**.coupangcdn.com" },
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
