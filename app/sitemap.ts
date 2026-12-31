import type { MetadataRoute } from "next";
import { business } from "./business";
import { commercialPath, commercialServicePath, commercialServices } from "./commercial-services/content";
import { publishedPages } from "./source-pages/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/privacy-policy",
    "/terms-and-conditions",
    commercialPath,
    ...commercialServices.map(({ slug }) => commercialServicePath(slug)),
    ...publishedPages.map(({ path }) => path),
  ];
  return paths.map((path) => ({ url: new URL(path, business.url).href }));
}
