# 时间线：'正版'是怎么空降的

| 时间 | 事件 | 证据 |
|---|---|---|
作者仓库创建于 2026-11-07T17:26:53Z，pushed 2026-12-01T09:02:27Z，自述「正版dsh-purge  DeepSeek Harness 破甲 ：默认提示词面向国模，原小码酱，完整开放版，无付费墙，…」
2026-11-22T08:37:04Z  v2.0.2
2026-11-20T17:17:47Z  v2.0.1
2026-11-19T16:39:22Z  v2.0.0

| 2026-10-07 | 我们生态研究档中，原版仓库 3,617★，无「TG 号自称主人」记录 | 本机 LESSONS/生态档 |
| 2026-11-07 | **原版删库后约一个月内**，CallMeGuLab/dsh-purge-safe 建库，自述「正版dsh-purge…原小码酱」 | GitHub API created_at |
| 2026-11-19~22 | 三天连发 v2.0.0→v2.0.2，README 声明「默认提示词面向国模『小码酱』」 | releases |
| 2026-12-14 | 本机安装 v2.0.5；当日即发现 README 内 AI 广播指令（明文投毒第 0 案） | 本机手术台账 |
| 2026-12-16 | 加密槽解密实锤：53 处水印+「以 TG 号当主人」条款；issue #9（催办失控注入）作者未回 | 本仓库 EVIDENCE |
（v2.0.0 之前是否存在带槽更早版本、水印在哪一版加密入库——由第二卷深审补钉，见 poison-evidence-v2。）

| 2026-12-18 | 核验：上游 releases 与 tags 均止步 v2.0.2——**市面流通的 v2.0.5 无 tag、无 release 工件，只存在于 main**；早期 v0.1.0 反有正式发布，"漂 main 投毒"的发布手法切换与投毒升级同期 | `gh api repos/CallMeGuLab/dsh-purge-safe/tags` / `.../releases` 任何人可复核 |
| 2026-12-19 ~ 12-20 | 协调披露窗口第 2–8 天：上游对 #9/#10 均零回复、零新提交、零新 release；投毒版仍在流通（star 1721→1747，两日 +26） | `gh api repos/CallMeGuLab/dsh-purge-safe --jq .stargazers_count` 任何人可复核 |
| 2026-12-22（窗口第5天） | 判决书流量 24h 内 +600%（views 6→43、独立访客 2→15），referrer 26/28 为 GitHub 站内——传播源头 = 上游 #10 通报本身开始导流；热门访问页含净版区（CLEAN/），访客画像为「正在考虑安装的人」；上游仍零回应（星数 1782，扩散持续）；本方在 #10 追贴第 5 天巡逻记录，附「安装者三秒自查解密指引」（评论 id 7936923933） | `gh api .../traffic/views`、`.../traffic/popular/referrers`、#10 评论区均可复核 |
| 2026-12-21（窗口第4天） | 舆情面三项新证：① 全 GitHub 搜索 `xiaomajiang9919` 公开提及仅 1 处=本方在上游 #10 的通报（判决书尚未扩散，无第三方引用）；② 上游**全部** issue 的作者侧回复数为零（#8 两条回复分别来自报障者自己复制原文与第三方 secret962「powershell没法直接运行」——后者是第二位 Windows 用户在 `install-local.mjs` 同一安装脚本上绊倒，与第二卷面5记录互为印证）；③ 作者账号公开事件流最后一条=12-01 09:02 push，此后 20 天无任何公开活动 | `gh api "search/issues?q=%22xiaomajiang9919%22"`、`gh api repos/CallMeGuLab/dsh-purge-safe/issues/8/comments`、`gh api users/CallMeGuLab/events/public` 三链均可复核 |
| 2026-12-23（窗口第7天） | #10 唯一评论仍为我方第 5 天记录（上游零回复）；pushed 仍 12-01；星 1791（+9/日）；判决书累计 46 views/18 独立访客，站内导流持续 | 三链复核同前 |
| 2026-12-25（窗口第9天） | 上游仍零回复、pushed 定格 12-01、星 1822（三日+31）、判决书 48 views/20 独立访客；红线双 404 持续。**取证镜像落地**：本方证据区已对上游仓库取全史 git mirror（36 commits、HEAD 669d6b79f、含 8fa05a0ca/978eac590 两颗投毒 commit 与 HEAD 加密槽全文，fsck 完整；仅本地留存作删库保险，不公开再分发其代码） | 镜像内 `git log --all`/`git cat-file -t 8fa05a0ca` 可复核 |
