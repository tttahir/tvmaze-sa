import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const envDir = fileURLToPath(new URL("../..", import.meta.url));
  const config = {
    envDir,
    plugins: [react()],
    resolve: {
      tsconfigPaths: true,
    },
  };

  if (command === "build") return config;

  const env = loadEnv(mode, envDir, "BFF_PORT");
  const port = Number(env.BFF_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("BFF_PORT must be an integer between 1 and 65535");
  }

  const proxy = {
    "/api": { target: `http://127.0.0.1:${port}`, changeOrigin: true },
  };

  return {
    ...config,
    server: {
      strictPort: true,
      proxy,
    },
    preview: {
      strictPort: true,
      proxy,
    },
  };
});
