import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Old pages folded into /about; the resume is the PDF itself.
  async redirects() {
    return [
      { source: "/experiences", destination: "/about", permanent: true },
      { source: "/skills", destination: "/about", permanent: true },
      { source: "/resume", destination: "/resume.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
