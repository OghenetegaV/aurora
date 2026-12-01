import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    // Serve every photo at quality 90 (Next.js' default of 75 visibly softens
    // portraits and product shots). Any other requested quality snaps to 90.
    qualities: [90],
    // Also generate AVIF, which keeps more detail than WebP at the same size.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
