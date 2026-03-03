import * as esbuild from "esbuild";
import { readFile } from "fs/promises";
import { sassPlugin } from "esbuild-sass-plugin";

// Plugin: Load .wgsl files as text
const wgslPlugin = {
  name: "wgsl-loader",
  setup(build) {
    build.onLoad({ filter: /\.wgsl$/ }, async (args) => {
      const text = await readFile(args.path, "utf8");
      return { contents: text, loader: "text" };
    });
  },
};

// Plugin: Load .lua files as text
const luaPlugin = {
  name: "lua-loader",
  setup(build) {
    build.onLoad({ filter: /\.lua$/ }, async (args) => {
      const text = await readFile(args.path, "utf8");
      return { contents: text, loader: "text" };
    });
  },
};

const watch = process.argv.includes("--watch");

const context = await esbuild.context({
  entryPoints: ["app/javascript/application.js"],
  bundle: true,
  sourcemap: true,
  format: "esm",
  outfile: "app/assets/builds/application.js",
  plugins: [wgslPlugin, luaPlugin, sassPlugin()],
  loader: {
    ".js": "jsx",
    ".jsx": "jsx",
  },
  jsx: "automatic",
  jsxImportSource: "react",
  // Wasmoon uses Node.js-only requires conditionally; mark as external
  external: ["url", "module"],
  define: {
    "process.env.NODE_ENV": JSON.stringify(
      process.env.NODE_ENV || "development"
    ),
  },
  logLevel: "info",
});

if (watch) {
  await context.watch();
  console.log("esbuild watching...");
} else {
  await context.rebuild();
  await context.dispose();
}
