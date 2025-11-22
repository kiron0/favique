import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-dialog",
      "@radix-ui/react-popover",
      "@radix-ui/react-select",
      "@radix-ui/react-toast",
      "@radix-ui/react-checkbox",
      "@radix-ui/react-label",
      "@radix-ui/react-scroll-area",
      "@radix-ui/react-slider",
      "@radix-ui/react-slot",
      "react-hook-form",
      "zod",
      "cmdk",
      "react-colorful",
      "emojibase-data",
    ],
  },
  turbopack: {},
  webpack: (config, { isServer, dev, webpack }) => {
    if (!isServer && !dev) {
      if (!config.resolve) {
        config.resolve = {}
      }
      config.resolve.fallback = {
        ...(config.resolve.fallback || {}),
        stream: false,
        util: false,
        buffer: false,
        crypto: false,
        path: false,
        os: false,
        fs: false,
        net: false,
        tls: false,
        child_process: false,
      }

      config.plugins = [
        ...(config.plugins || []),
        new webpack.IgnorePlugin({
          resourceRegExp:
            /^(stream|util|buffer|crypto|path|os|fs|net|tls|child_process)$/,
        }),
      ]

      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: "all",
          maxInitialRequests: 25,
          minSize: 20000,
          maxSize: 244000,
          cacheGroups: {
            default: false,
            vendors: false,
            framework: {
              name: "framework",
              chunks: "all",
              test: /(?<!node_modules.*)[\\/]node_modules[\\/](react|react-dom|scheduler|prop-types|use-subscription)[\\/]/,
              priority: 50,
              enforce: true,
            },
            nextjs: {
              name: "nextjs",
              chunks: "all",
              test: /[\\/]node_modules[\\/]next[\\/]/,
              priority: 45,
              enforce: true,
            },
            radix: {
              name: "radix-ui",
              chunks: "all",
              test: /[\\/]node_modules[\\/]@radix-ui[\\/]/,
              priority: 40,
              enforce: true,
            },
            cmdk: {
              name: "cmdk",
              chunks: "async",
              test: /[\\/]node_modules[\\/]cmdk[\\/]/,
              priority: 35,
              enforce: true,
            },
            emojiData: {
              name: "emoji-data",
              test: /[\\/]node_modules[\\/]emojibase-data[\\/]/,
              chunks: "async",
              priority: 35,
              enforce: true,
            },
            zod: {
              name: "zod",
              chunks: "all",
              test: /[\\/]node_modules[\\/]zod[\\/]/,
              priority: 30,
              enforce: true,
            },
            commons: {
              name: "commons",
              minChunks: 2,
              priority: 20,
              reuseExistingChunk: true,
            },
          },
        },
      }
    }
    return config
  },
  async headers() {
    return [
      {
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/favicon-:size.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/android-chrome-:size.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/og.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/fonts.json",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.jpg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.jpeg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.svg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.webp",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.avif",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/image",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ]
  },
}

export default nextConfig
