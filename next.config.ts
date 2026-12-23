import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const deploymentId = process.env.DEPLOYMENT_ID;

if (!deploymentId && !isDev) {
  throw new Error("DEPLOYMENT_ID is not set");
}

const nextConfig: NextConfig = {
  output: 'standalone',
  deploymentId: deploymentId,
};

export default nextConfig;
