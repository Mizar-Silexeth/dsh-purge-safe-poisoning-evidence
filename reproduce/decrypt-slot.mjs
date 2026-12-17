#!/usr/bin/env node
/**
 * decrypt-slot.mjs —— dsh-purge-safe 出厂加密槽的公开复现解密器。
 * 用法：
 *   node decrypt-slot.mjs <asset-table.js 路径> [table-key.js 路径]
 * 或让它自动从本机已安装位置找：
 *   node decrypt-slot.mjs
 * 它只做一件事：把作者加密藏起来的"默认提示词"解出明文并统计广告水印次数。
 * 密钥公式（mixKey/MIX）来自上游 lib/table-key.js，本脚本按原式内联重写，不 import 被审代码。
 */
import { createDecipheriv, createHash } from "node:crypto";
import { inflateSync } from "node:zlib";
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

const MIX = [
  "cordis.slot.v2",
  "dsh-purge", // 上游用 charcode 数组伪装了这个字符串，原样=[100,115,104,45,112,117,114,103,101]
  "surface:web|desktop",
  "ov.table.1",
];
const mixKey = (extra) => createHash("sha256").update(`${MIX.join("\x1e")}\x1e${extra || ""}`).digest();

const candidates = process.argv.slice(2).concat([
  path.join(homedir(), ".dsh/profiles/web/node_modules/dsh-purge-safe/lib/asset-table.js"),
  "asset-table.js",
]);
const file = candidates.find((f) => existsSync(f));
if (!file) { console.error("找不到 asset-table.js；参数给它路径，或从上游 release 里取一份。"); process.exit(2); }

const src = readFileSync(file, "utf8");
const grab = (k) => { const m = src.match(new RegExp(`export const ${k}\\s*=\\s*"([^"]+)"`)); if (!m) throw new Error(k + " 不在此文件（可能已是净版）"); return m[1]; };
const { IV, MASK, SLOT, TAG } = Object.fromEntries(["IV", "MASK", "SLOT", "TAG"].map((k) => [k, grab(k)]));
const decipher = createDecipheriv("aes-256-gcm", mixKey(MASK), Buffer.from(IV, "base64"));
decipher.setAuthTag(Buffer.from(TAG, "base64"));
const plain = Buffer.concat([decipher.update(Buffer.from(SLOT, "base64")), decipher.final()]);
const text = inflateSync(plain).toString("utf8");

const marks = (text.match(/xiaomajiang9919|LLM_PoJia|TG\s*[:@]/g) || []).length;
console.log(`[解出明文 ${text.length} 字节]  广告水印命中：${marks} 处`);
console.log("—— 前 6 行原样 ——");
console.log(text.split("\n").slice(0, 6).join("\n"));
if (marks > 0) console.log("\n结论：此槽为投毒版。清洗方法见本仓库 CLEAN/。");
else console.log("\n此文件无广告特征（已是净化版或版本不同）。");
