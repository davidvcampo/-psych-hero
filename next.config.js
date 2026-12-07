/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets Google sign-in run through this site's own address, which phones need
  // (see NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN in the README).
  async rewrites() {
    const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!project) return [];
    return [{ source: "/__/auth/:path*", destination: `https://${project}.firebaseapp.com/__/auth/:path*` }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

module.exports = nextConfig;
