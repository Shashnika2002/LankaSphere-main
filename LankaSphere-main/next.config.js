/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lankasphere-92dc5.firebasestorage.app",
      },
    ],
  },
  webpack: (config, { isServer }) => {
    // Prevent undici from being bundled (it uses private class fields unsupported by SWC)
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        undici: false,
      };
    }
    // Force Firebase to use browser bundles (not Node ESM that imports undici)
    config.resolve.alias = {
      ...config.resolve.alias,
      undici: false,
    };
    return config;
  },
};

module.exports = nextConfig;
