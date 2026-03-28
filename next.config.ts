import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Set turbopack root to the project directory so it can resolve next/package.json
  // The node_modules live at node_modules_new in this environment
  turbopack: {
    root: path.resolve(__dirname),
    resolveExtensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
  },
};

export default nextConfig;
