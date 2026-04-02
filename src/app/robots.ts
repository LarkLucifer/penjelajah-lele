import type { MetadataRoute } from "next";

const BASE_URL = "https://penjelajahlele.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/dashboard/*", "/akses-karyawan"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
