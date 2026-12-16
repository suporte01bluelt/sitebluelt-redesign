import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const entry = new URL("../dist/index.html", import.meta.url);
const placeholder = '<div id="root"></div>';
const html = await readFile(entry, "utf8");

if (!html.includes(placeholder)) {
  throw new Error("O ponto de montagem da aplicação não foi encontrado no build.");
}

const vite = await createServer({
  configFile: false,
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { hmr: false, middlewareMode: true, watch: null },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const markup = renderToString(createElement(App));
  await writeFile(entry, html.replace(placeholder, () => `<div id="root">${markup}</div>`));
} finally {
  await vite.close();
}
