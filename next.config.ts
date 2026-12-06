import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // The resume is the PDF itself.
  async redirects() {
    return [{ source: "/resume", destination: "/resume.pdf", permanent: true }];
  },
};

export default nextConfig;
