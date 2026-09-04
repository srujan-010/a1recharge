import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Allow ngrok tunnels to connect to the dev server and establish HMR WebSockets
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "https://*.ngrok-free.dev",
    "https://*.ngrok.app",
    "*.ngrok-free.dev",
    "*.ngrok.app"
  ],
  // Note: Turbopack is disabled by default in package.json. If you enable it, 
  // ensure you test HMR via ngrok, as it has a separate websocket implementation.
};

export default nextConfig;
