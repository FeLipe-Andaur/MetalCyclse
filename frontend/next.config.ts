import type { NextConfig } from "next";
const backend = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";
const config: NextConfig = {
  async rewrites() {
    // API y medios comparten origen en el navegador para preparar las sesiones Django.
    return [
      { source: "/api/v1/:path*", destination: backend + "/api/v1/:path*" },
      { source: "/media/:path*", destination: backend + "/media/:path*" },
      {
        source: "/assets/:path*",
        destination: backend + "/static/app/img/:path*",
      },
    ];
  },
};
export default config;
