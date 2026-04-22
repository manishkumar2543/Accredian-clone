import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default function nextConfig(phase) {
  return {
    reactCompiler: true,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    turbopack: {
      root: __dirname,
    },
  };
}
