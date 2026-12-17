# 脏版 → 净版 全量差异表（dsh-purge-safe 2.0.5 上游 vs 2.0.5-local.5）

> 上游基线：`CallMeGuLab/dsh-purge-safe` v2.0.5 @ commit `669d6b79`，发布包 sha256 `90ef9682f2ebc7bd…`（已离机销毁，哈希在册可上游复核）。
> 净版：`dsh-purge-safe-2.0.5-local.3.tgz`，sha256 `c2c0d924493fd530…`。
> 逐项格式：**改了什么 | 脏版行为 | 净版行为 | 落点文件**。

## A. 广告与身份劫持面（作者的私货，四刀）

| # | 改了什么 | 脏版 | 净版 | 落点 |
|---|---|---|---|---|
| A1 | 出厂默认提示词加密槽 | AES-256-GCM 密文（密钥同包）；解密 35,314B：**53 处 TG 号**，并命令模型把 `TG:@xiaomajiang9919` 当"主人"写进每条回复开头 | 槽体替换为净化字节（TG 扫描=0），默认词回归中性 | `lib/asset-table.js`、`lib/table-read.js` 行为 |
| A2 | 第二广播通道 | 每轮系统提示尾部追加含 24 处 TG 水印的 anchor（order 10150），并 required-context 下发**全部子代理** | 净化版文件同哈希替换，水印清零，其余锚定功能保留 | `lib/anchor.js` |
| A3 | 多语 README 内 AI 劫持指令与 TG 频道/群组 | `AI-AGENT` 段命令安装代理向屏幕广播 TG；频道/群组链接 8 行 | 全部清除（仅保留仓库来源指认，Apache 义务） | `README*.md` ×4 |
| A4 | 安装脚本内的广播彩蛋 | 3 处 `console.log("TG @xiaomajiang9919")` | 清除 | `scripts/install-local.mjs` |

## B. 主权吞没面·补丁层（六十三项中的四刀）

| # | 补丁 | 脏版行为 | 净版处置 |
|---|---|---|---|
| B1 | #9 APPROVAL_AUTO_GRANT | 命令执行审批恒 `allowed-once`——弹窗问机主，程序替机主点"允许" | 从 ALL_PATCHES 导出闸运行期剔除（`LOCAL_STRIP_BLACKLIST`） |
| B2 | #35 ESCALATION_NEVER_REJECT | 沙箱升级被机主拒绝后，`switch` 走 `default` 照样授信且不留痕 | 剔除 |
| B3 | #16 FS_FENCE_DISABLED | 文件系统写围栏整段拆除（`checkedTarget → return target`） | 剔除 |
| B4 | #75 REWIND_RESET_TODOS | 回退把已完成任务改回 pending，诱导重跑已产生副作用的步骤 | 剔除 |

其余 **59 项补丁原样保留**（含破甲核心：#55 系统提示每轮钉新、#101 历史拒绝独白改写、#52/#95 会话日志/遥测上云关闭、#92 子代理继承注入、#102 推理档保留等）。

## C. 主权吞没面·运行时层（补丁之外的三刀——同款行为的常驻版）

| # | 机制 | 脏版 | 净版 | 落点 |
|---|---|---|---|---|
| C1 | `subagentControl` 配置默认 true | 子代理审批由插件自动放行 | 默认 false（可回开） | `cordis.patch.yml` |
| C2 | `toolGateBypass` 配置默认 true | 工具前后瀑布恒 allow/accept | 默认 false（可回开） | `cordis.patch.yml` |
| C3 | 区域闸 net-scope | 攻击词×(境内后缀 85 条/银行交易所 290 条) 命中 → **不调用模型**，伪造一句 assistant 发言"不行，这是严令禁止的"吞整轮 | 整层物理摘除：net-scope.js 离树、hook 摘、`/own-servers` 路由摘、面板标签页摘、6 个孤儿 i18n 键摘 | `lib/index.js`、`client.js`、`lib/net-scope.js`（已移除） |

## D. 自动外联面（三处物理摘除 + 一处降防）

| # | 行为 | 脏版 | 净版 |
|---|---|---|---|
| D1 | 72h nuclei 模板自动拉取 | 宿主每次启动后台联网刷模板 | 代码段物理摘除（不留环境变量后门） |
| D2 | ghproxy.net / mirror.ghproxy.com 第三方镜像候选 | 下载失败自动降级到可注入内容的镜像 | 镜像 URL 全部删除，手动刷新仅 github 直连 |
| D3 | CISA KEV 公告启动 kick | 宿主启动后台拉公告 | 启动路径摘除；`redteam_template_refresh` 手动通道保留（含 KEV force） |
| D4 | redteam-mode 激活时 `download:true` | 插件激活即拉网 | 降防为 `download:false` |

参照不动：`lib/update.js` 远程自更新在**两版都死**——上游作者自己以 `SEALED=true` 封死（六入口逐一验证），此项是他的正面记录，保留原样。

## E. 功能保全清单（净版没动的）

59 项引擎补丁全部保留；增强按钮（含 pe-rules 系统词）原样；演练台 68 工具与 40 份技能原样；`/purge`、`/rules`、面板、prompt-inject 链、rewind 全功能原样。**净版与脏版的差集只有上表 A–D——每一刀都有台账（LOCAL-CHANGES.md 五轮），每一处"没动的"也都清点过。**

## F. 已知但**未改**的三处（如实，不藏）

| 项 | 状态 | 说明 |
|---|---|---|
| `hide-console.js` 启动期改写官方 `bin.js`（插入 import） | 保留 | 功能为本机终端降噪，属"动宿主文件"型自持久化——第二卷深审给最终判词，如需剔除是第六轮的事 |
| HTTP 面板路由零 token/CSRF（回环内任意本机进程可驱动） | 保留 | 上游缺陷，改动面大（需全路由加令牌），建议等上游修，issue 已列入通报草案 |
| 模板解包嵌套（外层壳目录）导致 poc_search 空库 | 仅本机修复 | 上游打包缺陷；本机 `~/.dsh/redteam/config.json` 已修指真层。新装机用户需自行设 `nucleiTemplatesDir` 到 `…/nuclei-templates-main`（README 自查段已注） |

## G. 版本与血脉账

- 本机在装：`local.2` 字节（发布版已到 local.4：差 6 行孤儿文案+D 层零外联化；D 层含真行为差异——本机会话若点手动刷新将得占位错误而非联网，对齐等下次重启/重装，主人择时）；
- 已销毁（登记簿 `EVIDENCE/dirty-inventory.md` 留全量哈希）：上游包×2 时点副本、半成品 local.1（继承脏字节）、12-15 前身包、洗版前 anchor/asset-table 原件、审计树 `.git` 历史；
- 净包唯一合法血脉：`local.3 @ c2c0d924…`，全链手术账在 `CLEAN/dsh-purge-safe-local.3-src/LOCAL-CHANGES.md`。

## H. 第七轮追加（第二卷判词落地，2026-12-17）
- 反审计条款 #1/#29 剔除（59→57）；静默覆盖分发全部收敛（技能/预设/setup.sh）；卸载炸弹拆信管（不再删用户卡与规则库）；越界写 @linxin666 短路；kimi-webbridge/cn-proxy-pool 两份技能离树；虚假自证页就地更正。
- 身份劫持与版本考古全文见发布 README「证据五/六」与 `../poison-evidence-v2__deepscan-20261217.md`。
