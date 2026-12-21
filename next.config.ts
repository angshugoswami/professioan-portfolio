import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Other lockfiles above this folder would otherwise confuse root detection.
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;
