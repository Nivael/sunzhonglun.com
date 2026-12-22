# sunzhonglun.com · 个人博客

Astro 静态站，仓库名与线上域名 `sunzhonglun.blog` 不同。需求只认 [PRD](docs/PRD.md)；功能缺项先改 PRD，协作与版本规则读 §8–9。工程改动走独立分支和 PR，验收后再合并。
改页面、交互、排版、目录或路由前读[站点结构与设计](docs/站点结构与设计.md)，保留 44rem 版心、正文衬线、主题、动效与移动端语言入口。现有写作与译稿保留原意。新增中文稿默认同轮完成英文四遍校订，先读[译稿规范](docs/translation-guide.md)。

## 常用命令

```
npm run dev       开发预览（localhost:4321）
npm run build     构建到 dist/（已 gitignore）
npm run preview   预览构建产物
npm test          单元测试（vitest，覆盖 src/lib/posts.ts）
```

## 关键实现细节

- **markdown 渲染口径**：`astro.config.mjs` 里 `syntaxHighlight: false`、`smartypants: false`。
  前者保证代码块只走 style.css 的 pre/code 样式，后者避免正文标点被替换。
  开启任意一个都会改变现有排版效果。
- **日期时区**：frontmatter 日期按 UTC 解析，`src/lib/posts.ts` 里全部用 `getUTC*` 取值，
  避免东八区下日期偏移一天。
- **英文译稿配对**：`content/posts-en/` 与 `content/posts/` 以完整文件 id 配对；
  英文稿不得写 date/slug，孤立译稿会中止构建。新中文文章默认同轮逐篇翻译，
  `tests/translation-backlog.json` 只登记明确欠稿；未登记的新稿缺少英文版会令测试失败。
  质量流程见 `docs/translation-guide.md`，不得接运行时机翻 API 或提交半成品。
- **双语 SEO**：只有存在对应页面时才显示语言入口并输出双向 hreflang；
  未翻译文章保持纯中文 canonical，不生成空英文页。
- **轻量 i18n**：当前语言由路由前缀、同名内容集合配对和 Base 的 `lang` / `alternatePath`
  统一确定；只有中英双语且正文为独立 Markdown，不引入运行时字典或完整 i18n 依赖。
  增加第三种语言或大量共用 UI 文案时再抽统一路由、字典与 fallback 模块。
- **RSS**（`src/pages/feed.xml.ts`）：手写 XML，格式与旧站 feed.xml 逐字节等价
  （pubDate 固定 `+0800`），不引入 @astrojs/rss 依赖。
- **CSS/JS 必须走 Astro 打包，不能放 public/ 固定路径**：Vercel 对静态资源发
  `max-age=31536000, immutable`，固定路径会让老访客永远拿到旧文件（v1.2 上线时踩过：
  返回访客的首页侧栏裸奔）。打包后文件名含内容哈希，每次部署自动失效。
  **测试线上改版效果时也务必硬刷新或无痕窗口。**

## 约定

- git 提交信息用中文
- 不要引入不必要的依赖，保持站点轻量、加载快
- 所有文案、注释用中文
- 每次迭代结束，在[迭代记录](docs/迭代记录.md)的记录区顶部新增一条，更新 PRD 对应版本状态和受影响章节。
