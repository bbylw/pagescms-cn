# Pages CMS

面向 GitHub 的开源 CMS。在浏览器里编辑 Markdown、YAML、JSON 与媒体，保存内容即把修改提交到代码库。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/collection-dark.png">
  <img src=".github/images/collection-light.png" alt="Pages CMS 里的文章列表，带有缩略图、作者与发布日期。">
</picture>

## 开始使用

[打开 Pages CMS](https://app.pagescms.org)，连接代码库，添加一份 `.pages.yml` 来定义编辑者可以修改的内容。想先看一个能跑通的例子，可以跟随[快速开始](src/content/docs/quick-start.mdx)。

面向编码助手：从要配置的站点代码库安装 [Pages CMS skill](https://github.com/hunvreus/pagescms/blob/main/skills/pages-cms/SKILL.md)。

```sh
npx skills add hunvreus/pagescms --skill pages-cms
```

## 自托管

用 Node.js 22.19 或更高版本运行安装向导。

```sh
npm create pagescms@latest -- my-cms
```

向导提供四种部署目标：

- [Node.js](src/content/docs/self-hosting/node.mdx)
- [Cloudflare Workers](src/content/docs/self-hosting/cloudflare.mdx)
- [Vercel](https://github.com/hunvreus/pagescms/blob/main/docs/public/self-hosting/vercel.md)（实验性）
- [Netlify](https://github.com/hunvreus/pagescms/blob/main/docs/public/self-hosting/netlify.md)（实验性）

按[自托管指南](src/content/docs/self-hosting/index.mdx)运行自己的实例。

## 开发

克隆代码库后，使用 Node.js 22.19 或更高版本与 pnpm 10。

```sh
pnpm install
cp .env.example .env.local
pnpm setup:github-app
```

选择 **Local development**，并在 `.env.local` 里设置 `BETTER_AUTH_SECRET`。Webhook 与凭据的说明见 [GitHub App 设置](https://github.com/hunvreus/pagescms/blob/main/docs/development/authentication.md)。

```sh
pnpm db:migrate
pnpm dev
```

打开 [localhost:3000](http://localhost:3000)。用 `pnpm validate` 检查修改。

## 文档

- [Pages CMS 文档](https://pagescms.org/docs/)
- [配置参考](src/content/docs/reference.mdx)
- [开发者指南](https://github.com/hunvreus/pagescms/blob/main/docs/index.md)
- [版本变更](https://github.com/hunvreus/pagescms/blob/main/CHANGELOG.md)

## 支持项目

- [赞助 Pages CMS](https://github.com/sponsors/hunvreus)
- [报告问题或建议新功能](https://github.com/hunvreus/pagescms/blob/main/CONTRIBUTING.md)
- [在 GitHub 上加星](https://github.com/hunvreus/pagescms)
- [加入 Discord](https://pagescms.org/chat)

## 许可

[MIT](https://github.com/hunvreus/pagescms/blob/main/LICENSE)。