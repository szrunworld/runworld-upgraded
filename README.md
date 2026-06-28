# Runworld Together 升级版静态站

本包已根据万企帮公开网站结构做了内容升级，但没有复制对方文案。核心升级：

1. 首页从单页展示升级为多页站点。
2. 新增七大服务线：公司注册、市场调研、市场准入、财税会计、法律人力、知识产权、选址地产。
3. 新增国家/地区 mega-menu 与国别页模板，已生成 7 个重点国别页。
4. 新增行业解决方案、关于我们、荣誉资质、客户案例、洞察/博客、联系页。
5. 新增隐私政策、条款和条件、免责声明、版权、网站地图、sitemap.xml、robots.txt。
6. 保留 Runworld 原有优势：合规红线、明码/拆分报价、巴西方案深度、本地 partner 分工。

## 上线前必须替换

- ICP 备案号：当前为 `粤ICP备XXXXXXXX号-1（上线前替换）`。
- 电话/微信号与二维码：当前为占位 SVG。
- 真实资质、客户案例、partner 说明与可公开 Logo。
- 任何国家/税务/签证/牌照细节，建议由本地持牌 partner 审核后再上线。
- 社交分享封面 `assets/og-cover.svg` 为占位。微信等部分抓取器不渲染 SVG 的
  `og:image`，正式上线建议替换为 1200×630 的 PNG/JPG 并把各页 `og:image`/
  `twitter:image` 指向它。

## SEO / 基础设施（已内置）

- 每页含 favicon（`favicon.svg`）、`canonical`、Open Graph 与 Twitter Card 标签。
- 自定义 404 页：`404.html`（含 `noindex`，未列入 sitemap）。服务器需配置
  指向它（如 Nginx `error_page 404 /404.html;`）。
- `en.html` 为英文落地页（`lang="en"`），目前导航/页脚仍为中文，属半成品。

## 定位与叙事（已统一）

全站已统一到 **RunWorld Global Expansion Operations（出海落地运营）** 叙事：
人 / 钱 / 合规 / 运营四柱 + 三大产品（出海落地诊断 → 国家落地包 → 本地运营托管）+
中国 ⇌ 美国旗舰双向通道 + 服务边界（RunWorld 主协调、持牌本地伙伴执行）+
品牌矩阵（RunWorld / RampingUp / Officeasy / First Impression）。导航、页脚、首页、
服务页、国家落地包、国别页与服务子页均已对齐。

## 入口文件

- 旗舰落地页：`global-expansion-operations.html`（自包含设计，单文件内联样式）
- 首页：`index.html`（多页站点，沿用 `assets/style.css`）
- 样式：`assets/style.css`
- 脚本：`assets/script.js`

## 部署

把整个文件夹上传到静态服务器即可。所有页面都是相对链接。
