import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath, URL } from "url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/cpns-2026-learning-hub/",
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
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
    ],
  },
});
