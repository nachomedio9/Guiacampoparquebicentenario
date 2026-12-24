import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const read = file => readFile(path.join(root, file), "utf8");

let html = await read("index.html");
const css = await read("styles.css");
let app = await read("app.js");
let treePhotos = await read("tree-photos.js");

const pageImages = [
  "assets/paginas/01_portada.png",
  "assets/paginas/02_como_usar_indice.png",
  "assets/paginas/03_introduccion_ubicacion.png",
  "assets/paginas/04_mapa_rutas.png",
  "assets/paginas/05_ambientes_observar.png",
  "assets/paginas/99_registro_fuentes_contratapa.png",
  "assets/paginas/chaja.jpg",
  "assets/paginas/carancho.jpg",
  "assets/paginas/rana-mono.jpg",
  "assets/paginas/reinamora.jpg",
  "assets/paginas/jacaranda-arbol.jpg",
  "assets/paginas/jacaranda-detalle.jpg"
];

for (const relativePath of pageImages) {
  const bytes = await readFile(path.join(root, relativePath));
  const mimeType = relativePath.endsWith(".jpg") ? "image/jpeg" : "image/png";
  const dataUri = `data:${mimeType};base64,${bytes.toString("base64")}`;
  app = app.replaceAll(relativePath, dataUri);
}

for (const asset of new Set(treePhotos.match(/assets\/paginas\/[\w-]+\.jpg/g) || [])) {
  const bytes = await readFile(path.join(root, asset));
  treePhotos = treePhotos.replaceAll(asset, `data:image/jpeg;base64,${bytes.toString("base64")}`);
}

html = html
  .replace(/\s*<link rel="preconnect"[^>]*>\s*/g, "\n")
  .replace(/\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, "\n")
  .replace(/<link rel="stylesheet" href="styles\.css(?:\?[^"]*)?">/, () => `<style>\n${css}\n  </style>`);

const scripts = [
  ["species-data.js", await read("species-data.js")],
  ["conservation-data.js", await read("conservation-data.js")],
  ["conservation-overrides.js", await read("conservation-overrides.js")],
  ["fichas-csv.js", await read("fichas-csv.js")],
  ["tree-photos.js", treePhotos],
  ["app.js", app]
];

for (const [name, source] of scripts) {
  const scriptTag = new RegExp(`<script src="${name.replace(".", "\\.")}(?:\\?[^"]*)?"></script>`);
  html = html.replace(scriptTag, () => `<script>\n${source}\n  </script>`);
}

html = html.replace(
  "<!doctype html>",
  "<!doctype html>\n<!-- Copia autocontenida. Fotos y sonidos de especies requieren conexión a iNaturalist. -->"
);

const output = path.join(root, "Guia_Campo_Bicentenario_Autocontenida.html");
await writeFile(output, html, "utf8");
console.log(output);
