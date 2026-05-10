import { build } from "rolldown";

async function main() {
  await build({
    input: ["./src/a.jsx", "./src/b.jsx"],
    transform: {
      jsx: "react",
    },
    output: {
      entryFileNames: "entries-[name]-[hash].js",
      chunkFileNames: "chunk-[name]-[hash].js",
      cleanDir: true,
      codeSplitting: {
        groups: [
          {
            name: "react",
            test: /node_modules[\\/]react/,
          },
        ],
      },
      dir: "build-1-output",
      format: "esm",
    },
  });

  await build({
    input: ["./src/a.jsx", "./src/b.jsx", "./src/c.jsx"],
    transform: {
      jsx: "react",
    },
    output: {
      entryFileNames: "entries-[name]-[hash].js",
      chunkFileNames: "chunk-[name]-[hash].js",
      cleanDir: true,
      codeSplitting: {
        groups: [
          {
            name: "react",
            test: /node_modules[\\/]react/,
          },
        ],
      },
      dir: "build-2-output",
      format: "esm",
    },
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
