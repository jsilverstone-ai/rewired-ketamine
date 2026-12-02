import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/thank-you", "/es/thank-you"],
    },
    sitemap: "https://www.rewiredketamine.com/sitemap.xml",
  };
}