import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Rutas antiguas: /buscar y /c/* se unificaron en /catalogo. La query (?q=…) se conserva.
  async redirects() {
    return [
      {
        source: "/buscar",
        has: [
          { type: "query", key: "categoria", value: "(?<categoria>[a-z-]+)" },
        ],
        destination: "/catalogo/:categoria",
        permanent: true,
      },
      { source: "/buscar", destination: "/catalogo", permanent: true },
      {
        source: "/c/:categoria",
        destination: "/catalogo/:categoria",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
