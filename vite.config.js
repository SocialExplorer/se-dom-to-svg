import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, "src/main.js"),
      name: "DomToSvg",
      fileName: (format) => `se-dom-to-svg.${format}.js`,
    },
    minify: "esbuild",
  },
});
