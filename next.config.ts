import type { NextConfig } from "next";

type RemotePattern = NonNullable<
  NonNullable<NextConfig["images"]>["remotePatterns"]
>[number];

const DEFAULT_API_URL = "https://api.mbnecuador.com";

function resolveApiUrl(): URL {
  const configured = process.env.API_URL?.trim();

  try {
    return new URL(configured || DEFAULT_API_URL);
  } catch {
    return new URL(DEFAULT_API_URL);
  }
}

const apiUrl = resolveApiUrl();
const apiProtocol = apiUrl.protocol === "http:" ? "http" : "https";

const remotePatterns: RemotePattern[] = [
  { protocol: "https", hostname: "opme.mbnecuador.com" },
  { protocol: "http", hostname: "localhost", port: "3000" },
  {
    protocol: apiProtocol,
    hostname: apiUrl.hostname,
    ...(apiUrl.port ? { port: apiUrl.port } : {}),
  },
];

const uniqueRemotePatterns = Array.from(
  new Map(
    remotePatterns.map((pattern) => [
      `${pattern.protocol}:${pattern.hostname}:${pattern.port ?? ""}`,
      pattern,
    ]),
  ).values(),
);

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    serverActions: {
      bodySizeLimit: '25mb'
    }
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: uniqueRemotePatterns,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
