// Build step: render each page to HTML and inject it into its file in dist, so
// it shows its content immediately instead of waiting for JavaScript.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const { pages } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

// Preload the two Latin font files (hashed names are only known after build).
const fonts = fs.readdirSync(path.join(dist, "assets")).filter(f => /^(inter|plus-jakarta-sans)-latin-wght-normal-.*\.woff2$/.test(f));
const preloads = fonts.map(f => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join("\n        ");
console.log(`Preloaded fonts: ${fonts.join(", ") || "none found"}`);

for (const [name, render] of Object.entries(pages)) {
    const file = path.join(dist, name);
    let html = fs.readFileSync(file, "utf8");
    if (!html.includes('<div id="root"></div>')) throw new Error(`#root placeholder not found in dist/${name}`);
    html = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
    html = html.replace("</title>", `</title>\n        ${preloads}`);
    fs.writeFileSync(file, html);
    console.log(`Pre-rendered dist/${name}`);
}
fs.rmSync(ssrDir, { recursive: true, force: true });
