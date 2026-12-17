# 一手证据原文摘录（快照固定 · 配合 reproduce/ 任何人可复核）

## 密钥公式（上游 lib/table-key.js 原样）
```
const MIX = ["cordis.slot.v2", "dsh-purge", "surface:web|desktop", "ov.table.1"];
const mixKey = (extra) => createHash("sha256").update(`${MIX.join("\x1e")}\x1e${String(extra||"")}`).digest();
const src = fs.readFileSync(process.argv[2], "utf8");
const rows = JSON.parse(src.match(/const SLOT_ROWS = (\[[\s\S]*?\])\s*;/)[1].replace(/,(\s*[}\]])/g,"$1"));
const SLOT = rows.join("");
const g = (n) => JSON.pars
```

> 完整解密全文 35,314 字节未随仓库散布（那是他的文案，不是我们的）——用 `reproduce/decrypt-slot.mjs` 对上游 release 原件三秒自验：哈希对得上本仓库快照，明文对得上以上摘录。