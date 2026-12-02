import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/app/"],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "Amazonbot",
          "cohere-ai",
          "Googlebot",
          "Bingbot",
        ],
        allow: [
          "/",
          "/asc-606",
          "/asc-606-vs-ind-as-115",
          "/audit",
          "/blog",
          "/glossary",
          "/alternatives",
          "/tools",
          "/pricing",
          "/schemas/",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: ["/api/", "/app/"],
      },
    ],
    sitemap: "https://soluqube.com/sitemap.xml",
  };
}
