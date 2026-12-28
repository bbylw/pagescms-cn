import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";
import cloudflare from "@astrojs/cloudflare";

const nimbusConfig = defineNimbusConfig({
  // Canonical origin. Change here when the site moves to another domain.
  site: "https://pagescms.ndjp.net",
  title: "Pages CMS",
  description:
    "Pages CMS 是一个开源的、以 GitHub 为内容底座的 CMS：Markdown、YAML、JSON 与媒体留在代码库，保存即提交。",
  locale: "zh-CN",
  homeLabel: "首页",
  github: "https://github.com/hunvreus/pagescms",
  socialImageAlt: "Pages CMS：把内容写回代码",
  head: [
    { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
    { tag: "meta", attrs: { name: "theme-color", content: "#f5f1e7" } },
  ],
  // The in-page review editor is a dev-only convenience; keep it off so the
  // site reads as the shipped design.
  review: { enabled: false },
  // Hand-written Chinese navigation: the order follows how a team adopts
  // the product (read → configure → use → deploy), not the folder tree.
  sidebar: {
    items: [
      {
        label: "开始",
        items: [
          { label: "概览", link: "/overview/" },
          { label: "快速开始", link: "/quick-start/" },
          { label: "工作原理", link: "/how-it-works/" },
        ],
      },
      {
        label: "配置",
        items: [
          { label: "配置总览", link: "/configuration/" },
          { label: "集合与文件", link: "/configuration/content/" },
          { label: "字段", link: "/configuration/fields/" },
          { label: "媒体", link: "/configuration/media/" },
          { label: "本地化", link: "/configuration/localization/" },
          { label: "设置", link: "/configuration/settings/" },
        ],
      },
      {
        label: "指南",
        items: [
          { label: "编辑内容", link: "/guides/editing/" },
          { label: "管理媒体", link: "/guides/media/" },
          { label: "协作者", link: "/guides/collaborators/" },
        ],
      },
      {
        label: "部署",
        items: [
          { label: "部署概览", link: "/self-hosting/" },
          { label: "Node.js", link: "/self-hosting/node/" },
          { label: "Cloudflare", link: "/self-hosting/cloudflare/" },
        ],
      },
      {
        label: "参考",
        items: [{ label: "配置参考", link: "/reference/" }],
      },
    ],
  },
});

export default defineConfig({
  // nimbus:adapter
  output: "static",
  adapter: cloudflare({ prerenderEnvironment: "node", imageService: "compile" }),
  session: false,
  devToolbar: { enabled: false },
  // Tailwind v4 via its Vite plugin (the integration Astro recommends).
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    nimbus(nimbusConfig, {
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      markdown: {
        hastPlugins: [tableScroll()],
        features: { headingAttributes: true },
      },
    }),
  ],
});