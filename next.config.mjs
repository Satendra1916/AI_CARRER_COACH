/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
    ],
  },
  // Groq SDK aur other server packages ko server-side rakhna
  serverExternalPackages: ["groq-sdk"],
};

export default nextConfig;
