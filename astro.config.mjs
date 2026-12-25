// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const site = "https://universalmemoryprotocol.io";
const ogImage = `${site}/og.png`;

// Self-hosted Umami (insights.applifyer.com). Page views plus Compass
// CONVERSION_EVENTS on primary CTAs (hero actions / spec card via
// data-umami-event + data-umami-event-location), no cookies or event data.
// The fleet tracker retains only standard UTM query fields, removes
// fragments, and respects the browser's Do Not Track request.
const analytics = {
  src: "https://insights.applifyer.com/insights.js",
  websiteId: "bf59e24b-d203-4db1-9802-b189dd54d978",
  domains: "universalmemoryprotocol.io,www.universalmemoryprotocol.io",
};

export default defineConfig({
  site,
  integrations: [
    starlight({
      title: "Universal Memory Protocol",
      description:
        "An open standard for agent memory. What MCP did for tools, UMP does for memory.",
      logo: { src: "./src/assets/ump-mark.svg", replacesTitle: false },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/theme.css"],
      components: { Footer: "./src/components/Footer.astro" },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/edihasaj/universal-memory-protocol",
        },
      ],
      head: [
        {
          tag: "script",
          attrs: {
            defer: true,
            src: analytics.src,
            "data-website-id": analytics.websiteId,
            "data-domains": analytics.domains,
            "data-do-not-track": "true",
            "data-exclude-search": "true",
            "data-exclude-hash": "true",
          },
        },
        { tag: "meta", attrs: { property: "og:image", content: ogImage } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        { tag: "meta", attrs: { name: "twitter:image", content: ogImage } },
        {
          tag: "link",
          attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" },
        },
        {
          tag: "link",
          attrs: {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
            crossorigin: true,
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "stylesheet",
            href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
          },
        },
      ],
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Introduction", link: "/introduction/" },
            { label: "Quickstart", link: "/quickstart/" },
          ],
        },
        {
          label: "The standard",
          items: [
            { label: "Specification", link: "/specification/" },
            { label: "Conformance", link: "/conformance/" },
            { label: "Ecosystem & positioning", link: "/ecosystem/" },
          ],
        },
        {
          label: "Background",
          items: [
            { label: "Rationale & landscape", link: "/rationale/" },
            { label: "Adoption & roadmap", link: "/adoption/" },
          ],
        },
      ],
    }),
  ],
});
