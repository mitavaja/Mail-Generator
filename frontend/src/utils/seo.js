const SITE_URL = "https://gettempmail.in";
const SITE_NAME = "GetTempMail";
const DEFAULT_IMAGE = `${SITE_URL}/og-cover.svg`;

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === "undefined") return;
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (typeof document === "undefined") return;
  let link = document.head.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Applies title, meta description, canonical URL, Open Graph, Twitter Cards,
 * robots directive, and optional JSON-LD structured data for the active route.
 */
export function applyPageSeo({
  title,
  description,
  path = "/",
  ogType = "website",
  robots = "index, follow",
  image = DEFAULT_IMAGE,
  schema = null,
  schemaId = "structured-data-jsonld"
}) {
  if (typeof document === "undefined") return () => {};

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;

  document.title = title;

  upsertMeta("name", "description", description);
  upsertMeta("name", "robots", robots);
  upsertLink("canonical", canonicalUrl);

  // Open Graph
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:type", ogType);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("property", "og:image", image);

  // Twitter Card
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", image);

  // Structured data: remove any prior prerendered or route-specific JSON-LD to prevent duplicates
  const existingSelectors = [
    document.getElementById("structured-data-jsonld"),
    document.getElementById("prerendered-structured-data"),
    document.getElementById(schemaId)
  ];
  for (const node of existingSelectors) {
    if (node && node.parentNode) {
      node.parentNode.removeChild(node);
    }
  }

  let scriptEl = null;
  if (schema) {
    scriptEl = document.createElement("script");
    scriptEl.id = schemaId;
    scriptEl.type = "application/ld+json";
    scriptEl.textContent = JSON.stringify(schema);
    document.head.appendChild(scriptEl);
  }

  return () => {
    if (scriptEl && scriptEl.parentNode) {
      scriptEl.parentNode.removeChild(scriptEl);
    }
  };
}

export { SITE_URL, SITE_NAME };
