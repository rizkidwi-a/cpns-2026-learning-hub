import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath, URL } from "url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import environment from "vite-plugin-environment";

const ii_url =
  process.env.DFX_NETWORK === "local"
    ? `http://uqzsh-gqaaa-aaaaq-qaada-cai.localhost:8081/authorize`
    : `https://id.ai/authorize`;

process.env.II_URL = process.env.II_URL || ii_url;

export default defineConfig({
  logLevel: "error",
  define: {
    global: "globalThis",
    __PAKET_INDEX__: JSON.stringify(readdirSync(new URL("../../content/", import.meta.url))
      .filter(name => /^bab-\d+$/.test(name))
      .flatMap(name => {
        const dir = new URL(`../../content/${name}/`, import.meta.url);
        if (!readdirSync(dir).includes("paket.json")) return [];
        const { bab, nomor_paket, latihan } = JSON.parse(readFileSync(new URL("paket.json", dir), "utf8"));
        // Bab 59–68 sudah memiliki nomor tampilan sebelum ada metadata nomor_paket.
        const nomor = nomor_paket ?? (bab >= 59 && bab <= 68 ? bab - 58 : null);
        if (!Number.isInteger(nomor) || nomor < 1) throw new Error(`Nomor paket tidak valid: ${name}`);
        const lengkap = latihan.length === 110 && latihan.every((q, i) =>
          q.id === `b${bab}-${String(i + 1).padStart(3, "0")}` &&
          q.subtest === (i < 30 ? "twk" : i < 65 ? "tiu" : "tkp"));
        return [{ bab, nomor, lengkap }];
      }).sort((a, b) => a.nomor - b.nomor)),
  },
  build: {
    emptyOutDir: true,
    sourcemap: false,
  },
  optimizeDeps: {
    rolldownOptions: {
      transform: { define: { global: "globalThis" } },
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:4943",
        changeOrigin: true,
      },
    },
  },
  plugins: [
    environment("all", { prefix: "CANISTER_" }),
    environment("all", { prefix: "DFX_" }),
    environment({
      II_URL: process.env.II_URL,
      II_CANISTER_ID: process.env.II_CANISTER_ID || (new URL(process.env.II_URL || "https://id.ai").hostname === "beta.id.ai" ? "fgte5-ciaaa-aaaad-aaatq-cai" : "rdmx6-jaaaa-aaaaa-aaadq-cai"),
    }),
    react(),
  ],
  resolve: {
    alias: [
      {
        find: "declarations",
        replacement: fileURLToPath(new URL("../declarations", import.meta.url)),
      },
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
    ],
    dedupe: ["@icp-sdk/core"]
  },
});
