import { useEffect } from "react";
import { SITE_URL } from "@/config/env";

interface SeoOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  structuredData?: Record<string, unknown> | null;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSeo({
  title,
  description,
  canonicalPath = "/",
  ogImage = "/images/hero-varkala.jpg",
  structuredData = null,
}: SeoOptions) {
  useEffect(() => {
    const cleanPath = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_URL}${cleanPath === "/" ? "/" : cleanPath}`;
    const resolvedImage = ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`;
    const clippedDesc = description.slice(0, 160);

    document.title = title;
    upsertMeta("name", "description", clippedDesc);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", clippedDesc);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", resolvedImage);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", clippedDesc);
    upsertMeta("name", "twitter:image", resolvedImage);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);

    const scriptId = "vh-structured-data";
    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();

    if (structuredData) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, ogImage, structuredData]);
}
