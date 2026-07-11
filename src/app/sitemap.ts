import type { MetadataRoute } from "next";

const BASE_URL = "https://kevynndelgado.com";

const routes = ["", "/about", "/cv", "/research", "/publications", "/projects", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
