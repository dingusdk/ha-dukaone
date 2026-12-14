
import fs from "node:fs";
import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import replace from "@rollup/plugin-replace";

const manifest = JSON.parse(
  fs.readFileSync("custom_components/dukaone/manifest.json", "utf8")
);
const version = manifest.version ?? "0.0.0";

export default {
  input: "src/main.ts",
  output: {
    file: "custom_components/dukaone/frontend/ui.js",
    format: "es",
    sourcemap: true,
  },
  plugins: [
    replace({
      __VERSION__: JSON.stringify(version),
      preventAssignment: true,
    }),
    resolve(),
    typescript(),
  ],
};