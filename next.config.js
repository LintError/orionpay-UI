/** @type {import('next').NextConfig} */
const nextConfig = {
  // Limit scripts and network egress to this application and its testnet APIs.
  // Next.js hydration currently needs inline scripts, and component libraries
  // use inline styles. Eval is reserved for development's hot reloader.
  async headers() {
    const development = process.env.NODE_ENV === 'development';
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'" + (development ? " 'unsafe-eval'" : ""),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self' https://horizon-testnet.stellar.org https://friendbot.stellar.org"
        + (development ? " ws: wss:" : ""),
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; ');

    return [{
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        os: false,
        crypto: false,
        module: false,
        'sodium-native': false,
        'require-addon': false,
      };
      
      // Completely exclude sodium-native and require-addon from the client bundle
      config.externals = config.externals || [];
      config.externals.push({
        'sodium-native': 'sodium-native',
        'require-addon': 'require-addon',
      });
      
      // Ignore warnings for sodium-native and require-addon
      config.ignoreWarnings = [
        ...(config.ignoreWarnings || []),
        /require-addon/,
        /sodium-native/,
        /Critical dependency/,
      ];
    }
    return config;
  },
};

module.exports = nextConfig;
