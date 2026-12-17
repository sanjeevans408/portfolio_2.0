import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "portfolio-offline",
      apply: "build",
      enforce: "post",
      generateBundle(_, bundle) {
        const files = [
          "sanjeev-ai.svg",
          "documents/Sanjeevan_Resume_ATS.pdf",
          "images/profile.webp",
          "images/projects/gym.webp",
          "images/projects/chatbot.png",
          "images/projects/realchat.png",
          "images/projects/webscrapper.png",
        ];
        const digest = createHash("sha256");
        for (const file of files) digest.update(readFileSync("public/" + file));
        const assets = Object.keys(bundle).filter((name) => name.startsWith("assets/"));
        digest.update(readFileSync("index.html")).update(JSON.stringify(assets));
        const version = digest.digest("hex").slice(0, 14);
        const worker = readFileSync("src/offline-worker.js", "utf8");
        this.emitFile({
          type: "asset",
          fileName: "offline.js",
          source: worker
            .replace("__BUILD__", version)
            .replace("/* PRECACHE */", JSON.stringify(["/", ...files, ...assets]).slice(1, -1)),
        });
      },
    },
  ],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
