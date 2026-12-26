import type { NextConfig } from "next";

const devOrigins = process.env.ALLOWED_DEV_ORIGINS
  ? process.env.ALLOWED_DEV_ORIGINS.split(",").map((origin) => origin.trim())
  : [];

// Se define en el workflow de GitHub Pages (p. ej. "/El-Vueltero-gallery").
// En local queda vacío y la app se sirve desde la raíz.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  ...(basePath && { basePath }),
  images: {
    unoptimized: true,
  },
  ...(devOrigins.length > 0 && { allowedDevOrigins: devOrigins }),
};

export default nextConfig;
