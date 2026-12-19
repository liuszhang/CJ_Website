# （已评审）CJOntology 文档站结构规划方案-20261217

> 状态：**（已评审）** —— 2026-12-17 D1/D2/D3 三枝决策已在对话中逐枝拍板定稿，本文件为后续编码唯一依据。
> 触发（用户原话）：「我想完整重新规划一下文档的目录结构，这样就可以把结构做好，页面预留，逐步完善；你先帮我设计一下，参考其他优秀的产品文档结构」。
> 对象：官网 `aibasedplay.com/docs/cjo/` 文档站（当前 11 页，2026-12-17 已上线 10 页 + connectors 1 页本地待发布）。
> 参考：Diátaxis 四象限框架（Vonage / Gatsby / Cloudflare 采用）、Cognite docs（Mintlify 三栏，顶层按能力域）、Cloudflare Developers。
> 纪律：只设计不编码；文档为唯一真理源；一次一个决策点；现有内容零删除零重写。

---

## 0. 一页结论

| 问题 | 结论 |
|---|---|
| 做成什么 | 五板块文档结构：入门 / 使用指南 / 核心概念 / API 速查 / 支持；核心概念全平铺，API 速查独立 |
| 现有 11 页怎么办 | **零删除、零重写**，仅换导航归属与面包屑；`integration.html` 留使用指南；`concepts.html` 作核心概念板块总纲 |
| 页面怎么预留 | 12 个预留页：导航灰字「规划中」可点击，占位页给出现有页替代链接，不进 sitemap / pager；后续只替换单页 HTML |
| URL 变不变 | **不变**。物理路径、文件名、canonical、官网入口、内部链接全保持；只改表现层（导航树 / 面包屑 / 首页卡片 / 搜索索引） |
| 服务端动不动 | **不动**。不碰 nginx、不做 301、不重启；静态站原地重组 |
| 落地节奏 | 批次一骨架 → 批次二占位 → 批次三逐页填充(P0→P1→P2) → 一次性发布 |

---

## 1. 现状诊断

现有 11 页按 Diátaxis 四象限归类，覆盖严重偏科：

| 象限 | 回答的问题 | 现状 |
|---|---|---|
| 教程 Tutorials | 「教我做一遍」· 学习导向 | **空缺** |
| 操作指南 How-to | 「我怎么…」· 目标导向 | **空缺** |
| 解释 Explanation | 「为什么」· 理解导向 | 已有 ~5 页（concepts / runtime / scopes / evolution / boundary） |
| 参考 Reference | 「是什么」· 信息导向 | 已有 ~5 页（metamodel / architecture / connectors / integration / overview） |

问题：

1. **四维混作一维**：11 页塞进「入门 / 核心模型 / 进阶」三组，教程味的 overview 与参考味的 metamodel 与解释味的 boundary 同级，用户无法按「学 / 做 / 查 / 懂」分流。
2. **缺教程与操作指南**：无任何 step-by-step 页，新手只能读概念自己拼；「我怎么接入数据源」站内无答案。
3. **无扩展位**：分组是扁平列表，新增章要手改 4 处（NAV / pager / 首页卡片 / 搜索索引）——本次加 connectors 即验证。

---

## 2. 决策树（三枝，全部已定稿）

| # | 问题 | 定稿 | 关键结论 |
|---|---|---|---|
| D1 | 目录组织主维度 | 五板块 | 入门 / 使用指南 / **核心概念（全平铺）** / **API 速查（独立）** / 支持；现有页零删零重写；concepts 作核心概念总纲；integration 留使用指南；API 板块只放预留页 |
| D2 | 预留页呈现 | A | 灰字角标可点击 + 占位页给出现有替代链接 + 搜索标「规划中」+ **不进 sitemap** + 不进 pager；后续只换该页 HTML |
| D3 | 迁移与 URL 兼容 | 保持 | **URL / 物理路径 / 文件名 / canonical 全不动**；只改表现层；面包屑带板块名；sitemap 增量补 1 条 connectors |

### 2.1 D1 补充拍板记录

- 用户提出「参考和理解能否合并为一个：核心概念」→ 采纳，但坚持核心概念下**全部一级平铺，无二级分组**。
- 用户提出「API 速查拆成独立板块」→ 采纳；进一步确认范围 = **仅 API/动作/错误码三个预留页**，现有规格页（architecture / connectors / runtime）不动。
- `integration.html` 落位二选一 → 用户选 A：留「使用指南」，与预留 guide 页并列，标注为现有综合版，guide 补全后自然退居。

### 2.2 D3 取证（为何 URL 必须保持）

| 约束 | 证据 | 改 URL 后果 |
|---|---|---|
| sitemap 已收录 10 条 | `sitemap.xml` 中 10 条 `docs/cjo/*.html` | 改路径⇒10 条全失效，需 301 或重提交 |
| 官网入口指向 index | `index.html` / `products/cjo.html` 各一处 `docs/cjo/index.html` | 改路径⇒首页与产品页入口断链 |
| 11 页互相平铺链接 | `href="xxx.html"` 同目录 | 改目录⇒全站内部链接断，需批量改 |
| 静态站无 301 能力 | nginx 纯静态托管 | 做重定向要动 nginx，超出范围 |

---

## 3. 最终目录结构

```
DOCS / CJOntology
│
├─ ① 入门  Get started                          ← 学习导向
│   ├─ 产品概览                 overview.html            [现有]
│   ├─ 快速开始 · 5 分钟跑通     quickstart.html          [预留 P0]
│   └─ 第一个本体：从对象到规则   first-ontology.html      [预留 P1]
│
├─ ② 使用指南  Guides                           ← 目标导向
│   ├─ 集成与部署（现有综合版）  integration.html         [现有]
│   ├─ 定义对象与关系           guide-model.html         [预留 P1]
│   ├─ 接入数据源 / 外部 API     guide-integration.html   [预留 P1]
│   ├─ 配置补全源与闸门          guide-completion.html    [预留 P1]
│   ├─ 在仿真态验证变更          guide-simulation.html    [预留 P2]
│   ├─ 提交并审核演进提案        guide-proposal.html      [预留 P2]
│   └─ 私有化离线部署           guide-deploy.html        [预留 P2]
│
├─ ③ 核心概念  Core Concepts                    ← 全部一级平铺，无二级分组
│   ├─ 核心概念总纲              concepts.html            [现有，板块总纲]
│   ├─ 产品概览                  overview.html            [现有，双入口：入门+此]
│   ├─ 元模型 M0–M8              metamodel.html           [现有]
│   ├─ 服务分层                  architecture.html        [现有]
│   ├─ 执行链                    runtime.html             [现有]
│   ├─ 双作用域                  scopes.html              [现有]
│   ├─ 自演进机制                evolution.html           [现有]
│   ├─ 数据连接器与补全机制      connectors.html          [现有]
│   └─ 产品边界                  boundary.html            [现有]
│       （后续新概念直接在此追加一行）
│
├─ ④ API 速查  API Reference                    ← 仅预留页
│   ├─ API 参考首页              api/index.html           [预留 P0]
│   ├─ M2 平台动作目录           api/actions.html         [预留 P1]
│   └─ 配置与错误码              api/config.html          [预留 P2]
│
└─ ⑤ 支持  Support
    ├─ 常见问题 FAQ              faq.html                 [预留 P1]
    ├─ 故障排查                  troubleshooting.html     [预留 P2]
    └─ 版本变更记录              changelog.html           [预留 P2]
```

> `overview.html` 作为入门与核心概念的**双入口**（导航两处引用同一 URL，不复制页面）。

---

## 4. 预留页规则（D2）

| 层面 | 规则 |
|---|---|
| 导航 | 预留项灰字 + 角标「规划中」，**可点击** |
| 页面 | 统一占位模板：标题 + 「本节规划中」+ **现有页的真实替代链接**（绝不空白、绝不 404） |
| 搜索 | 命中，但结果条目前缀「规划中」并排在现有页之后 |
| sitemap | **不收录**预留页，避免搜索引擎抓空页 |
| pager | 预留页不进上/下篇链，避免断链 |

占位模板示意：

```
核心概念 › 配置与错误码                    [规划中]

  配置与错误码

  本节规划中。当前可参考：

  · 元模型 M0–M8        —— 配置项所在的维度定义
  · 集成与部署          —— 现有运行与交付基线
  · 数据连接器与补全机制 —— 补全源绑定与闸门配置
```

**核心收益**：预留页可点、有内容、有出口；真实内容写好只需替换该页 HTML，导航 / 搜索 / sitemap 全不用动。

---

## 5. 迁移与 URL 规则（D3）

1. **文件名与路径**
   - 现有 11 页：路径、文件名、canonical 全不变。
   - 新增预留页：除 API 板块用 `api/` 子目录外，其余放 `docs/cjo/` 根层（与现有页同级，避免深层路径）。
2. **面包屑**：由「文档中心 › 当前页」改为「文档中心 › 板块 › 当前页」，板块名来自导航分组，**纯展示不影响 URL**；预留页同样带板块面包屑。
3. **sitemap**：现有 10 条 + connectors 1 条 = 11 条实际页；预留页不进；新增页上线时增量追加，不重排已有条目。

---

## 6. 落地影响面

| 改动 | 是否影响 URL | 是否动 nginx |
|---|---|---|
| 导航树 5 板块 | 否 | 否 |
| 面包屑加板块 | 否 | 否 |
| 首页卡片改造 | 否 | 否 |
| 搜索索引重排 | 否 | 否 |
| 现有 11 页重生成（文件名不变、版本号升 c） | 否 | 否 |
| 新增预留页（新增路径，非改） | 否 | 否 |
| sitemap +1 条 connectors | 否 | 否 |

一句话：**纯前端目录重组，不动 URL、不动服务端、不打断任何已上线链接。**

---

## 7. 分批实施顺序

| 批次 | 内容 | 产出 |
|---|---|---|
| 一 · 骨架 | 改 `NAV` 五板块 + 面包屑 + pager + 首页卡片 + 搜索索引，重生成现有 11 页 | 新导航结构上线准备（不新增预留页） |
| 二 · 占位 | 生成 12 个预留页占位模板 | 全结构可见、无空白页 |
| 三 · 填充 | 按 P0 → P1 → P2 逐页把预留页写成正式内容，每次只替换单页 | 文档逐步完善 |
| 四 · 发布 | 全部完成后一次性发布（含 sitemap +1 connectors） | SFTP + md5 + `.bak` 备份 |

### 优先级清单

- **P0**（下一批优先，补齐后文档即闭环）：`quickstart` / `api/index`
- **P1**（有真实素材即可写）：`first-ontology` / `guide-model` / `guide-integration` / `guide-completion` / `api/actions` / `faq`
- **P2**（长尾按需）：`guide-simulation` / `guide-proposal` / `guide-deploy` / `api/config` / `troubleshooting` / `changelog`

---

## 8. 涉及文件清单（估计）

| 文件 | 改动 |
|---|---|
| `D:/tmp/cjo_docs_common.py` | `NAV` 改五板块；`page()` 支持板块面包屑；CSS/JS 版本号 → `20261217c` |
| `D:/tmp/gen_cjo_docs_part1.py` | 首页卡片改造（5 板块入口） |
| `D:/tmp/gen_cjo_docs_part2.py` / `part3.py` | pager 链按板块内调整 |
| `docs/cjo/assets/cjo-docs.js` | 搜索索引重排 + 「规划中」标记 + 排序 |
| `docs/cjo/assets/cjo-docs.css` | 预留页角标 / 灰字 / 占位模板样式 |
| `docs/cjo/*.html`（11 页） | 重生成（导航 / 面包屑 / 版本号） |
| `docs/cjo/` 预留页（12 个） | 新增占位模板 |
| `sitemap.xml` | +1 条 connectors（预留页不进） |

---

## 9. 状态与未决

- 状态：**（已评审）** —— D1/D2/D3 全部定稿，可作为后续编码唯一依据。
- 尚无未决项；批次三各页的具体内容需按当时真实素材逐枝确认，不预设。
- 本方案**不含**：实际编码、预留页正式内容撰写、发布上线。这些按批次执行，每批单独授权。

---

## 10. D4 导航交互增强（2026-12-17 追加，已实施）

> 用户在结构上线后提出三项导航层增强，均属表现层改动：**不改任何页面正文、URL、canonical、面包屑、pager、sitemap**。仅改侧栏导航的层级呈现与交互，版本号 `20261217c` → `20261217d` 破 7d 缓存。

| 需求 | 实现 | 技术落点 |
|---|---|---|
| ① 使用指南分模块多层级 | 「使用指南」板块改为 4 个二级折叠模块：建模与元模型 / 数据与集成 / 运行与决策 / 部署；现有 `integration.html` 保留为板块顶层项（标注「综合版」），零删页零返工 | `cjo_docs_common.py` 的 `NAV` 支持 `("sub", 模块名, [...])` 二级结构；`sidebar()` 递归渲染 |
| ② 每个章节可展开折叠 | 5 个板块头 + 4 个模块头均可点击折叠；caret 图标旋转指示；当前页所在折叠链自动展开以免高亮被藏 | CSS `.d-fold-head/.d-fold-body/.d-fold.collapsed`；JS `initFold()` 用 localStorage 键 `cjo-docs-fold` 记忆状态 |
| ③ 目录区拖拽调整宽度 | 侧栏右缘拖拽柄，范围 200–420px，双击复位 264px；fixed 定位由 JS 同步横向位置（侧栏为 sticky+overflow，absolute 会随滚动漂移） | CSS `.d-resizer`；JS `initResizer()` 改 `--sidebar-w` CSS 变量，localStorage 键 `cjo-docs-sidebar-w` 记忆；≤820px 移动端抽屉固定宽、柄隐藏 |

**关键实现约束**：
- 侧栏是 `position:sticky` + `overflow-y:auto` 容器，拖拽柄必须 `position:fixed` 并由 JS 用 `getBoundingClientRect().right` 同步 `left`，否则滚动时漂移。
- 拖拽宽度驱动的是 grid 第一列 `--sidebar-w`，`d-main`/`d-toc` 自动跟随，无需改正文布局。
- 折叠状态与宽度都是纯前端 localStorage，不影响任何其他页面或服务端。

**验收（本地 CDP）**：5 板块头 + 4 模块头 + 25 导航项 + 1 拖拽柄齐全；折叠点击后 collapsed/aria 正确且刷新后持久化；拖拽 264→324px 生效、`--sidebar-w` 与侧栏实际宽度一致、刷新后保持、双击复位 264px；移动端柄隐藏、菜单按钮正常、无横向溢出；控制台 0 错误。

**状态**：已发布上线（17:04），27 文件 md5 全 OK，备份 `.bak-d4-20261217170417`。

### 10.1 D4 上线后修复（17:08）

| 问题 | 根因（CDP 取证） | 修复 |
|---|---|---|
| 子章节文字靠右 | 模块头 HTML 里 caret 在 span 前，`.d-fold-caret{margin-left:auto}` 把 caret 顶到最右，文字被挤到 x≈160（子项在 x≈41） | `sidebar()` 把 span 放前、caret 放后，文字回到 x≈30、caret 到 x≈221，与板块头齐平 |
| 点目录后滚动回顶 | `<a href="xxx.html">` 整页导航，浏览器默认新页 scrollY=0 / 侧栏 scrollTop=0（折叠头点击本身不影响滚动） | JS `initScrollMemory()`：`beforeunload` 存页面+侧栏滚动到 sessionStorage，载入后双 rAF 恢复；带 #锚点时交给浏览器；用后即清 |

版本号 `20261217d` → `20261217e`。CDP 复验：模块头文字 x=30/caret x=221、跨页跳转 scrollY 466→466、侧栏 500→500（连续跳转同样保持）、0 JS 错误。

**状态**：已发布上线（17:12），27 文件 md5 全 OK，备份 `.bak-fix2-20261217171233`；真实域名 25 页全 200 且 `20261217e` 全命中，线上 CDP 复验模块头对齐与跨页滚动保持均通过（scrollY 327→327、侧栏 420→420）、0 错误。

### 10.2 一级板块折叠修复（17:20）

- 问题：一级板块头点击无法收起（二级模块正常）。根因是板块容器 class 为 `d-nav-group`、缺 `d-fold`，而 CSS 规则 `.d-fold.collapsed > .d-fold-body` 需 `d-fold` 才匹配，JS 加的 `collapsed` 未被 CSS 消费。
- 修复：`cjo_docs_common.py` `sidebar()` 板块容器改为 `d-fold d-nav-group`，一级二级统一折叠规则。CSS/JS 未动，版本号保持 `20261217e`。
- CDP 复验：一级板块（当前页/非当前页）与二级模块均可正常收起展开、aria 与 localStorage 正确、0 错误。
- **状态**：已发布上线（17:23），仅重传 25 个 HTML，md5 全 OK，备份 `.bak-fold1-20261217172339`；真实域名 25 页全 200 且修复钩子命中、线上 CDP 一级板块收起验证通过、0 错误。

## 11. 自演进机制页内容完善（17:26）

- 属批次三（内容填充）的首批：把 `evolution.html` 从 3 节扩为 10 节，基于源码与已归档设计文档取证，不新增未证实数字。
- **素材来源**：多层网络式本体建模与动态演进技术方案、本体演进 Agent 演进判定逻辑说明（源码级）、变更提案按置信度自动接受并落盘方案、审核 Agent 默认全放行方案、演进 Agent 定时开始方案、根因溯源知识自演进方案。
- **口径纠正**：旧页「审核不可跳过 + 低风险数值可自动微调」混淆了「默认关闭的自动落盘通道」与「M7 微调」；新页明确审核默认必经、自动落盘 `AutoLandEnabled=false` 默认关、阈值 90、Deduplication 恒 0 不自动、不回滚，并澄清 AuditAgent 数据校验放行 ≠ 演进提案审批。
- **新增结构**：自进化飞轮 / 三类智能体 / 三条差异输入通道 / 三种触发时机 / 提案判定规则 / 审核与落地 / 落地分支与人工兜底 / 版本与血缘 / 护栏与边界 / 延伸方向（规划中）。含 1 张内嵌 SVG 流程图（archify 技能不可用，改用 SVG，跟随明暗主题）+ 6 张表 + 2 个 callout。
- **视觉**：CSS 加 `.d-figure/.d-figure-cap`；版本号 `20261217e` → `20261217f`（CSS 变更破缓存）。
- **状态**：已发布上线（17:33，26 文件；17:39 应用户要求删除末节「延伸方向（规划中）」，仅重传 evolution.html 1 文件、备份 `.bak-deloutlook-20261217173914`）。当前 evolution 为 9 节/9 TOC/6 表；真实域名版本 `20261217f` 命中、outlook 残留 0、流程图 725×448 正常、线上 CDP 0 溢出/0 错误；sitemap 不变。后续改动经用户授权可直接发布、无需逐次确认。

## 12. 快速开始页转正（17:44）

- 属批次三内容填充第二页：`quickstart.html` 从 PLANNED 占位页转为正式页，内容全部基于源码与设计文档取证，不编造命令。
- **素材来源**：学生成绩种子本体拆分播种方案（播种两步：本体定义 M0–M7 / 示例实例数据 + 21 条关系边；provider 勾选粒度、账本按域定向、HomeCode 只补空幂等、三角色、前置判据缺失即抛不产半成品）、卫星演示链路「安装即可用」整改方案（重播种子即恢复）、integration/overview（运行基线 .NET 10 / PostgreSQL+pgvector / 可选 Neo4j / gRPC+SignalR / ARM64 信创 tar.gz）、products/cjo + runtime/scopes/evolution（M4 场景、规则命中、执行器、决策回传、双作用域、仿真 diff→提案→审核落地）。
- **口径**：5 分钟 = **用现成演示域跑通主链**，不是从零建模。8 节：前置条件 / 5 分钟路径 / 交付启动 / 播种演示域（定义→实例两步、顺序不能反）/ 首页看数（M8 看板）/ 跑通场景 / 改一处看演进 / 下一步。含 3 表 + 9 步骤 + 3 卡片 + 2 callout。
- **改造点**：`cjo_docs_common.py` 的 NAV 把 quickstart 的 planned 标记 True→False（全站侧栏去角标）；`gen_cjo_docs_part4.py` 从 PLANNED 列表移除 quickstart（预留页 14→13）；`gen_cjo_docs_part1.py` 新增 `quickstart_body`/`quickstart_toc` 并加入 PAGES（上一篇产品概览、下一篇第一个本体）。
- **状态**：已发布上线（17:44），因子站全侧栏角标变化重传全站 25 HTML，md5 25/25 OK，备份 `.bak-quickstart-20261217174421`；CSS/JS 未改、版本号仍 `20261217f`。真实域名 quickstart 200/23579B、PLANNED 残留 0、8 h2、侧栏角标 0；线上 CDP 8 h2/8 TOC/3 表/9 步骤/3 卡片/2 callout、上下篇与卡片链接正确、0 溢出/0 错误。
- **sitemap**：quickstart 曾是占位页故未进 sitemap；转正后按 §5「新增页上线增量追加」补入（16→17 条，备份 `sitemap.xml.bak-quickstart-20261217174527`），线上已收录。**以后占位页转正需同步补 sitemap**。

## 13. 第一个本体页转正（17:49）

- 属批次三内容填充第三页：`first-ontology.html` 从 PLANNED 占位页转为正式页，内容基于源码与设计文档取证，不编造。
- **素材来源**：卫星通信设备管理 G0-M1 实体定义设计（M1 建模原语：字段 `Code/Name/DataType/Required/DictCode/Aliases/Min/Max/Order`、生命周期 `LifeCycleStates`、外键 `Constraints`、字段映射 `Mappings`；DataType=string/number/datetime；字典前置；按 Code 幂等导入）、M1 字段类型扩展方案、多层网络式本体建模与动态演进技术方案（分层网络式 M0⊕…⊕M7、跨层网络 M2 作用 M1/受 M3 约束/在 M4 编排/由 M5 执行、AI 辅助建模、语义版本 Major.Minor.Patch）、concepts/metamodel/runtime/evolution 现有口径。
- **内容**：8 节——建模顺序 / ① M0 字典 / ② M1 对象 / ③ M1.5 关系 / ④ M2 动作 / ⑤ M3 规则 / ⑥ M4 场景 / 落地验证与版本。以「设备参数表」贯穿；含 2 表 + 6 步骤 + 2 callout。
- **改造点**：`cjo_docs_common.py` NAV 把 first-ontology 的 planned 标记 True→False；`gen_cjo_docs_part4.py` 从 PLANNED 列表移除（预留页 13→12）；`gen_cjo_docs_part1.py` 新增 `first_ontology_body`/`first_ontology_toc` 并加入 PAGES（上一篇快速开始、下一篇定义对象与关系）。
- 🔴 **踩坑**：part2/part3 脚本 import part1 定义，单独重跑会连带重写 part1 页；最终必须 part1→4 完整顺序重跑一遍确保一致。
- **状态**：已发布上线（17:49），重传全站 25 HTML + sitemap 共 26 文件，md5 26/26 OK，备份 `.bak-firstont-20261217174932`；CSS/JS 未改、版本号 `20261217f`。sitemap 补入 first-ontology（17→18 条）。真实域名 200/23238B、PLANNED 残留 0、8 h2、建模原语钩子在；线上 CDP 8 h2/8 TOC/2 表/6 步骤/2 callout、侧栏角标 False、上下篇正确、0 溢出/0 错误。

## 14. 核心概念页新增「推理引擎」章（17:55）

- 用户要求在「核心概念」页增加「推理引擎」章并完善内容；按新授权做完校验直接发布。
- **素材来源**（均 2026-12-17 完成的方案，源码级口径）：《平台推理引擎方案》——统一图结构推理引擎 = 算子 C# SPI + 策略 DSL 有序阶段管道 + 三条内置策略（子图 / 根因溯源 / 影响传导）；8 算子 seed/expand/filter/score/prune/select/conclude/emit；承载于 M3 新种类 `Inference`（字标「策」、条件树=触发门槛、Outcome 留空）；引擎纯计算不写库、结果契约 subgraph/path/impacted、物化由调用方执行器；全局最优 `maxProduct(pathConfidence)` 取代 BFS 首见即定；实例关联一律走关系边（2026-10-08 铁律）；ScopeId/ProjectCode/AllowedObjectCodes 权限过滤、截断显式、不以空结果冒充成功；与 M1.5 关系定义推理 `RelationInferenceWorker` 区分。《锌耗 AI 归因接入推理引擎关系链证据方案》——项目策略 `tdh_zinc_attribution`、只做关系链证据不打分不出置信度、种子 5→节点 372/边 632、「有关联 ≠ 有因果」。
- **内容**：concepts 3 章→4 章，新增 h2#inference + 5 个 h3 子节（管辖边界 / 算子+策略 DSL / 三条内置策略 / 承载触发与结果契约 / 应用示例锌耗归因），6 表 3 callout；lead 补「推理」、meta 5→7 分钟、术语表补 3 条。TOC 首次引入三级（lvl-3，CSS 已支持、connectors 有先例）。
- **改造点**：`gen_cjo_docs_part1.py` 定义 `INFERENCE_SECTION`（字面串+helper 拼接、独立常量不碰原 % 参数元组），concepts_body 第二段加一个 %s 占位并在参数元组第二位插入该常量，concepts_toc 扩为 9 项（4×lvl2 + 5×lvl3）。NAV / sitemap 未变（concepts 早已正式且 URL 未动）。
- **状态**：已发布上线（17:55），仅重传 concepts.html 1 文件，md5 OK，备份 `.bak-inference-20261217175527`；CSS/JS 未改、版本号 `20261217f`。真实域名 200/27223B、推理章在、4 h2/5 h3、TOC 4 lvl2 + 5 lvl3、关键口径全命中、既有页回归正常；线上 CDP 6 表/3 callout、三级锚点跳转正常、表格文字色随主题 `rgb(27,36,52)`→`rgb(231,237,247)`、0 溢出/0 错误。
- **后续调整（18:03）**：用户反馈「没看到新章节」（其实打开的是文档中心首页、且推理章在页内非侧栏项）后，要求改为侧栏独立项并多用图——推理引擎已从 concepts 抽出为独立正式页 `inference.html`，concepts 保留摘要 + 卡片链接；详见 §15。

## 15. 推理引擎独立页 + 安装 Archify（18:03）

- 用户两项要求：①「推理引擎」侧栏独立成项；②安装 archify 技能、页面多用架构图 / 流程图。
- **技能**：安装 `archify-visualizer`（Archify 交互式架构图生成器，基于开源 Archify Agent Skill 规范）。其方法论：提取节点 / 分组边界 / 链路 / 主路径 / 分支 → 选图型（architecture / workflow / sequence / data-flow / lifecycle）→ 生成无外部 CDN 依赖的交互式单文件 HTML（节点搜索 / 主题切换 / 主链路高亮 / 导出 PNG·SVG）。装后当前会话未自动加载，直接读 `~/.workbuddy/skills/archify-visualizer/SKILL.md` 用地方法论即可。
- **页面**：新建独立正式页 `inference.html`（8 h2 / 8 TOC / 3 表 / 3 callout / 4 卡片），含 **3 张按 archify 方法论设计的内嵌 SVG 图**（整体架构分层图 / 8 算子阶段管道流程图 / 三条内置策略分叉图），沿用文档站 CSS 变量自动跟随明暗主题、零外链；另产出 **1 份 Archify 交互式 HTML 图** `assets/inference-archify.html`（24 节点 / 8 边，可搜索 / 切主题 / 高亮主链路 / 导出），页面卡片链接。concepts 页的推理章缩为 1 段摘要 + 卡片，避免重复。
- **改造点**：`cjo_docs_common.py` NAV 在「核心概念」板块 metamodel 后加 `("inference.html","推理引擎",False)`；`gen_cjo_docs_part1.py` 的 `INFERENCE_SECTION` 缩为摘要 + card、concepts_toc 回退为 4 项；新建 `gen_cjo_docs_part5.py`（import part1 helper）生成 inference.html（prev 元模型、next 执行链）；sitemap 补 inference（18→19 条）。CSS/JS 未改、版本号仍 `20261217f`。
- **状态**：已发布上线（18:03），`D:/tmp/deploy-inference-page.py` 传 28 文件（26 HTML + 交互图 + sitemap），md5 28/28 OK，备份 `.bak-inference-page-20261217180359`。真实域名 inference 200/40888B、8 h2/3 SVG 图、交互图 200/20404B、sitemap 19 条含 inference、既有页回归正常；线上 CDP——侧栏独立项「推理引擎」flag=False（无规划中角标）、3 图 725px 渲染、SVG 文字随主题 `rgb(91,104,121)`→`rgb(163,176,196)`、pager 正确；交互图 24 节点/8 边、搜索高亮 4、主链路高亮、主题切换、0 溢出 0 错误。
