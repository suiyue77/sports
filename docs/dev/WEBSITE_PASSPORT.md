# Website Passport · Sports

Profile: full. Canonical serving URL: https://my-sports-lab.vercel.app/

Compatibility URL: https://sports-two-xi.vercel.app/ remains attached to the same Production environment; new links should use the canonical URL.

| Area | Owner / check |
|---|---|
| W01 Reader | `src/lib/agent-reader.ts`, `src/pages/agent/index.astro`, `src/pages/agent/site.json.ts`, `public/llms.txt`; verify built output via `npm run check:reader`. |
| W02 Design | [Design](../design/README.md), `src/styles/global.css`, `src/layouts/Base.astro`. |
| W03 Responsive | Record the desktop viewport first. For simulated checks use Chromium at 1280×800 CSS pixels, DPR 2. Follow a sport into a guide, check section location versus current page, and open the reading index. |
| W04 Expression | [Wish](../wish/LATEST.md) and actual content/source definitions; distinguish known facts, suggestions and missing evidence. |
| W05 Engineering | `package.json`, lockfile, Astro source; clean install and static build. |
| W06 CI | DEPLOY_ONLY; [Dev direction](LATEST.md) and actual hosting workflow/config. Do not infer production from local build. |
| W07 Security | Public content only; no credentials, private records, unauthorized assets or internal control-plane metadata. Verify actual publish scope. |
| W08 Accessibility/performance | Test focus, navigation, overflow, image states and relevant interaction/loading; retain limitations of browser emulation and external dependencies. |
| W09 Governance | [AGENTS](../../AGENTS.md), [Wish](../wish/README.md), [Dev](README.md), [Design](../design/README.md). |

Freshness: the reader is a source-derived catalog, not a real-time status claim. Any future checked/updated claim needs its real source instant and visible PT/SGT display with supported precision. This map is an implementation contract, not a blanket compliance certification.

首页改动验收采用 [首页 Design](../design/README.md#首页--运动选择与入门)。以同视口截图对照首屏动作与栏目密度，实际点按目录锚点和栏目链接，再用键盘确认可进入指南。独立记录浏览器、构建、Reader 与生产回读结果。

## Owner-facing visual review

When asking the owner to judge appearance, show the images directly or provide one HTML file with all review images embedded. For a comparison, put before and after side by side under the same content, viewport, theme and interaction state. Label both views, the device or simulated viewport, and the theme, and identify the baseline and candidate.

Open the delivered entry point and confirm that the images are visible to the intended recipient within the existing access permissions. Use Markdown links as an evidence index. A link-only index does not complete visual review. Record functional checks and release acceptance separately.
