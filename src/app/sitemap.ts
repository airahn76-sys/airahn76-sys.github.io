import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/products/apc-pistons",
    "/products/kpr-rings",
    "/manufacturing",
    "/apc-factory",
    "/catalogs",
    "/about",
    "/support",
    "/quote",
    "/terms",
    "/privacy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency:
      route === "" || route.startsWith("/products")
        ? ("weekly" as const)
        : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/products" ? 0.9 : 0.75,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${SITE_URL}/products/${product.id}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
