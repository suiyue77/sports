# Design · Sports

深绿、米白和少量亮绿，系统无衬线字、克制运动场线稿。首页引导、栏目目录和文章阅读分别承担不同任务。复用共享 Base 布局及 CSS；原创图形只作示意。

**Executable owner:** [global.css](../../src/styles/global.css) and [shared layout](../../src/layouts/Base.astro). Change shared semantic roles there rather than creating a duplicate global token table. Preserve existing ordinary-page hierarchy, readable line length, native links, visible focus, contrast, and responsive behavior. Test desktop 1440×900 and mobile 440×956 CSS pixels (DPR3/touch), including the actual primary controls; a simulator is not a physical-phone test. The current light design is intentional; dark mode has not been independently qualified and is not a release claim.

Read [Wish interpretation](../wish/DESIGN.md) before navigation/product changes. No approved aesthetic redesign is implied by this document.

## 首页 · 运动选择与入门

读者先决定运动，再进入规则、技巧或装备文章。深绿开篇保留运动场线稿，主操作定位到运动目录，入门推荐是次操作。目录将配图、指南数量和栏目说明放在同一个原生链接，手机上收成带缩略图的列表。三个栏目各有一个正文入口。指南区保留每项运动的首篇文章及原有来源。

采用 [TopInspo 设计词汇](https://topinspo.design/vocabulary) 的动作层级、邻近和可点击区域原则。更新首页时对照 [Passport](../dev/WEBSITE_PASSPORT.md) 检查首屏主操作、目录链接、键盘焦点、手机溢出和后续文章路径。

## 实质 UI 改造验收

重大页面、布局或交互变更先定位本地 Design/Wish 和读者任务，参考 [Topinspo Design Vocabulary](https://topinspo.design/vocabulary) 或 [Web Interface Guidelines](https://vercel.com/design/guidelines) 等适用实例，记录具体问题、选用或拒绝的原则及可观察目标；不照搬参考站皮肤或新增重复 token。授权的共享设计标准可用时一并读取，本地设计与内容权威不变。

将上面的运动目录与首屏主动作设计扩展到栏目和文章；检查真实运动目录、指南路径、长标题/空列表及键盘触控，示意图不冒充真实训练证据。 按 [现有验收入口](../dev/WEBSITE_PASSPORT.md) 对比同条件改造前后，检查桌面 1440×900、Chrome 手机 440×956 CSS px/DPR3/触控以及适用主题、极端内容与状态，实际完成读者操作。PR 或任务记录包含准确候选、参考取舍、真实截图/测试、缺陷和未验证项；重大或审美不确定改造须独立复核，保留已有明确用户签收门禁。缺适用证据或重大缺陷不能标视觉 PASS；自检、独立审阅、真人认可和构建/部署分开。小改轻量验证，不因本规则新建 CI、修改托管配置或强制改版。
