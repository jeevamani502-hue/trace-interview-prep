/**
 * The whole site is content: no server logic, no request-time data, nothing
 * per-user beyond what localStorage holds. So it ships as a static export,
 * which runs free on GitHub Pages (and on any other static host unchanged).
 *
 * NEXT_PUBLIC_BASE_PATH is set by CI when publishing to a project page served
 * from a sub-path, e.g. /trace-interview-prep. Empty for local dev.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath,
  // Emit /learn/x/index.html rather than /learn/x.html so any static host
  // resolves nested routes without extension guessing.
  trailingSlash: true,
  images: { unoptimized: true },

  /**
   * The Anthropic SDK reaches for `node:fs` and `node:path` to resolve OAuth
   * profiles from disk. In the browser we always pass an explicit key, so that
   * path is dead code — but webpack still has to resolve it. Strip the `node:`
   * scheme so the requests become ordinary module names, then map those to
   * `false` for the client bundle.
   */
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/^node:/, (resource) => {
          resource.request = resource.request.replace(/^node:/, '');
        }),
      );
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        os: false,
        crypto: false,
        stream: false,
        child_process: false,
        util: false,
        url: false,
        http: false,
        https: false,
        zlib: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

export default nextConfig;
