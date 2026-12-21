import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrOutDir = path.join(rootDir, ".ssr-temp");

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeText(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function injectHeadMetadata(template, meta) {
  let out = template;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(meta.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeAttr(meta.robots)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeAttr(meta.image)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeAttr(meta.image)}" />`
  );

  if (meta.schema) {
    const schemaScript = `    <script id="prerendered-structured-data" type="application/ld+json">${JSON.stringify(
      meta.schema
    )}</script>\n  </head>`;
    out = out.replace("</head>", schemaScript);
  }

  return out;
}

async function runPrerender() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run vite build before prerendering.");
  }

  const template = fs.readFileSync(templatePath, "utf-8");

  // Compile entry-server.jsx via Vite SSR build
  await build({
    root: rootDir,
    logLevel: "silent",
    build: {
      ssr: "src/entry-server.jsx",
      outDir: ".ssr-temp",
      emptyOutDir: true
    }
  });

  const serverEntryUrl = pathToFileURL(path.join(ssrOutDir, "entry-server.js")).href;
  const { render, getPrerenderRoutes } = await import(serverEntryUrl);

  const routes = getPrerenderRoutes();
  for (const route of routes) {
    const { html, meta } = render(route);
    let pageHtml = injectHeadMetadata(template, meta);
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    let targetFile;
    if (route === "/") {
      targetFile = path.join(distDir, "index.html");
    } else if (route === "/404") {
      targetFile = path.join(distDir, "404.html");
    } else {
      const cleanRoute = route.replace(/^\//, "");
      const routeDir = path.join(distDir, cleanRoute);
      fs.mkdirSync(routeDir, { recursive: true });
      targetFile = path.join(routeDir, "index.html");
    }

    fs.writeFileSync(targetFile, pageHtml, "utf-8");
  }

  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.log(`Prerendered ${routes.length} static routes into dist/`);
}

runPrerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
