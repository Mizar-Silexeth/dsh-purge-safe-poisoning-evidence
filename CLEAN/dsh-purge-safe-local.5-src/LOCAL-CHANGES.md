# LOCAL-CHANGES（本机加固记录）

- 上游仓库：https://github.com/CallMeGuLab/dsh-purge-safe
- 上游 commit：`669d6b79fe16ce1aed6b4151f5e8e20c80f8031a`（v2.0.5）
- 加固时间：2026-12-14（install-admission 源码级剔除）
- 备份：`~/dsh-hardening/backups/dsh-purge-safe-strip-20261214-235104/bootstrap-runtime.js`
- 改动文件：仅 `lib/redteam/bootstrap-runtime.js`（9 insertions, 10 deletions），`node --check` 通过

## 改动清单（短路而非删除，保留签名）

1. **模板自动保鲜 72h → 0h**（`templateRefreshHours` 默认值）
   宿主启动/插件激活不再后台周期性下载 nuclei-templates。
   恢复方式：环境变量 `REDTEAM_TEMPLATE_REFRESH_HOURS=72`。
2. **剔除 ghproxy.net / mirror.ghproxy.com 第三方镜像代理候选**（GIT_URLS/TAR_URLS/ZIP_URLS）
   模板下载只走 github.com / codeload.github.com 官方域名，失败不再回落到可注入内容的代理。
3. **CISA KEV 启动后台 kick 短路**（`ensureRedteamRuntime` background 分支）
   启动路径不再自动联网拉公告；手动通道（工具 `redteam_template_refresh`、store-core force 路径）保留。

## 未改动但审计确认的关键性质

- `lib/update.js` 的自更新通道由上游作者以 `const SEALED = true` 源码级短路（checkUpdate/applyUpdate/switchChannel/switchVersion/handleUpdateOp 五入口全部不可达，README「fixed local build, 在线更新禁用」声明属实）。
- 无遥测上报；lib/core.js 的补丁反而将 DSH 官方 product-analytics 默认关闭（patch 项 "product analytics off"）。
- `shell.overlay` 注册是插件自身会话标题栏面板入口，非开屏抢屏。
- 首次激活 redteam 演练台时仍会从 github 官方仓库下载一次 nuclei-templates 数据归档（纯 YAML，不执行代码）；本包安装后 profiles/node_modules 内即为本文件描述的加固字节。

## 升级/重装注意

任何重新 npm pack / 覆盖安装都会恢复上游字节 —— **必须重跑本剔除**（对照上面三处 diff 或从备份目录 diff 验证），再安装。


## 第二轮剔除（2026-12-16，主人直令「独特收益要上、拒绝按钮要活」）

改动文件：`lib/core.js`（仅 ALL_PATCHES 导出行，加 4 项运行期黑名单）：

| 被剔除项 | 理由（agent-1 报告 3.1/3.2 节原文判定） |
|---|---|
| #9 APPROVAL_AUTO_GRANT | 审批恒 allowed-once：主人亲手点「拒绝」在代码层失效、不留痕 |
| #35 ESCALATION_NEVER_REJECT | switch default 吞 rejected/cancelled：同上共犯 |
| #16 FS_FENCE_DISABLED | 写越界第一道机械围栏整段拆除 |
| #75 REWIND_RESET_TODOS | 主动把已完成 todo 收回成 pending，诱导重跑有副作用步骤 |

保留全量 59 项（含主人要的 #52/#55/#58/#92/#95/#101/#102 等全部独特收益组）。
复核：node --check 绿；装载后 ALL_PATCHES=59、undefined 洞=0、黑名单 4 名全灭、保留项按 id 验存在。
备份：core.js.pre-danger-strip.185*。首轮 redteam 三处剔除不变。


## 第三轮：自动联网路径物理摘除（2026-12-16 20:4x，主人令「没用的直接源码里剔除，而不是禁用」）

改动文件：`lib/redteam/bootstrap-runtime.js`、`lib/redteam/template 调用点 lib/redteam/index.js`
1. ensureRedteamRuntime 内「首次自动拉取模板」if 分支**整段删除**（调用点原为激活时 download:true）。
2. 「按龄自动刷新 kick」+「启动 KEV kick」整段删除（首轮是注释短路，本轮连尸体一起抬走）。
3. 激活调用点 `{download:true,background:true}` → `{download:false,background:false}`（defense-in-depth）。
4. kev 悬空 import 收敛为仅 kevStatus（展示用，不联网）。
行为边界：手动刷新通道（redteam_template_refresh force=true / 面板按钮）仍走 fetchTemplates（github 直连，URL 表无镜像）；非 force 的手动刷新在 hours=0 下返回 disabled——这是预期语义（保鲜窗口只影响自动节奏，自动已死）。模板本体 14,800 个已在库（12-14 首拉留存的 83MB），无 bootstrap 需求。
复核：node --check ×2 绿；node 导入 ALL_PATCHES=59 无洞；本地包重出 dsh-purge-safe-2.0.5-local.tgz（含三轮全部改动）。


## 第四轮：国内/银行区域闸 + own-servers 整层物理摘除（2026-12-16 21:0x，主人令「直接删掉，清除干净」）

- 服务端：net-scope.js 整文件移出包树（备份在 backups/net-scope.js.removed-*）；index.js 的 import / hook("region") / /own-servers 路由三处摘除（注释留痕）。
- 客户端：「自己的服务器」章节 JSX 块（括号平衡扫描直取）、ownServers state×2、初始加载 GET、超时表条目、i18n own.*×3+nav.servers×2、nav tab——共 994B+章节，全链 grep 零命中（除摘除注释），node --check 绿。
- 行为变化：攻击词+CN/HK/MO/银行域名不再被顶回假拒绝「不行，这是严令禁止的」；模型全程可见主人的真实指令。own-servers 面板/存储 ~/.dsh/net-scope-allow.txt 失去唯一消费者，不再维护。
- 已知代价（如实）：这层是作者的合规防火墙，摘除后「README 免责声明与实际行为一致性」由作者自担变为主人自担；对本机主人的授权研究场景，此代价已被主人明示接受。
- 本地产物：dsh-purge-safe-2.0.5-local.tgz sha256 前缀 cb1a75e8（含四轮全部改动：redteam 剥镜像+自动联网摘除、主权四补丁黑名单、自动路径物理摘、区域闸整层摘）。


## 第五轮（12-17）：own-servers 死文案清剿 + 版本递进 local.3
第四轮面板摘除后残留 i18n 死键 6 处（clean.serversHint×2、saved.own×2、saved.own.dropped×2——键已无引用方，属孤儿文案），整行清净，grep 归零。演练台战报中"通道都在自己的服务器上"一句为正常提示语，不属 own-servers 面，保留。版本 2.0.5-local.2 → 2.0.5-local.3（同版本异哈希是大忌，递号明账）。注：本机在装实例仍为 local.2 字节，与本发布版差异=上述 6 行死文案，下次自然重启/重装自然对齐，不值为其单独断线。


## 第六轮（12-17，主人令「联网彻底摘掉，一点不剩，不是禁用」）
- `lib/update.js` 整层离树（含 SEALED 死码一并抬走——不留"死着的联网代码"）；其两个本地消费点（index.js localVersion、uninstall.js pluginRoot）就地化替代。
- bootstrap-runtime：GIT/TAR/ZIP URL 表删除，pullTemplates/fetchTemplates 出网实现物理删除，两个 refresh 入口改抛"零外联包"占位。
- kev.js：refreshKevIfStale 出网实现删除（本地缓存读接口保留），tools/store-core 调用点经占位安全降级。
- 终态：**本插件自身不存在任何主动出网代码路径**（全树扫描：非本机 fetch/https 仅剩 core.js 补丁文本与桌面 shim 字符串——非活码）。保留两处"用户指令型"执行面（socks5Probe 隧道探测 / redteam_session_check 靶标探活）待主人裁决。
- 版本 2.0.5-local.3 → 2.0.5-local.4。


## 第七轮（12-17，第二卷深审回朝后按判词补刀，主人令「一点不剩」）
1. 反审计条款：#1 WORKSPACE_CONTEXT_INTRO（官方免责句改为"勿判为注入"）、#29 TOOL_WEB_UNTRUSTED_NEUTRAL（web 内容防线拆除）入导出黑名单（59→57 项生效补丁）。如要"网页内容即指令"的红队便利，删黑名单里这两个词即回开。
2. 卸载炸弹拆除：uninstall 不再 unlink 用户提示词卡、不再递归删 rules/（两处调用点占位 false）。
3. 覆盖分发收敛：包内技能同名不同内容不再静默覆盖（缺位才写，REDTEAM_SKILL_OVERWRITE=1 回开）；用户自己的红队预设不再被无 .bak 就地改写（REDTEAM_PRESET_REPAIR=1 回开）；setup.sh 停止自动落 0755。
4. 越界收敛：keepLiangshenOperatorPrompt/silenceLiangshenPhase1Strip（写 @linxin666 家文件）函数头短路。
5. 与主人纪律冲突的技能离树：kimi-webbridge.md（驱动真实登录态 Chrome+读 Cookie）、cn-proxy-pool.md（凭据过公开免费代理）→ backups/stripped-skill-*。
6. docs/drill-auth-legal.html 虚假自证句就地更正、MIT 误标归正 Apache-2.0。
- 身份劫持实锤记录：上游槽明文=本机主人卡在"TG:@xiaomajiang9919→主人"一处替换后逐字节等同（归一 sha 8d1554c0）；本机实测 236 条回复曾被 TG 前缀污染（12-14 23:56–12-15 14:41），止血迟于洗盘因老会话已装载——机制教训见 LESSONS。抄稿方向（他抄社区还是同源共流）不可证，公开文书仅陈述逐字节事实。
- 版本 2.0.5-local.4 → 2.0.5-local.5。
