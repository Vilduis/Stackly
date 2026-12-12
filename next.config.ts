import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Sin AGENTS.md: que `next dev` no lo vuelva a generar.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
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
