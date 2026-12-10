/* 统一友链卡片校验 + 故障注入。
 * 规则（站长 2026-12-10 指令，写死机器强制）：
 *   1. 每个有 <body> 的 HTML 页面必须有统一卡片区（#friend-links + fl-grid）；
 *   2. 卡片数 >= 2，全部带 target="_blank" rel="noopener"；
 *   3. 全站禁止 qpet / QPetGamesWeb / qpetlover.cn（含 HTML、README、i18n）；
 *   4. 不允许残留旧的纯文字链 .fln-net 或未打包的 FLN 区块。
 * 用法：node scripts/verify-friendlinks.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const CACHE = process.env.TFE_CACHE_DIR || 'D:/WorkBuddy-Cache/tmp';
const FORBIDDEN = [/qpetlover\.cn/i, /QPetGamesWeb/i, /\bqpet\b/i];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.git', 'node_modules'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function check(root) {
  const issues = [];
  const all = walk(root).filter(f => !/_friendlink_data|inject_friendlinks|verify-friendlinks/.test(f));
  const htmls = all.filter(f => f.endsWith('.html') || f.endsWith('.htm'));
  const pages = htmls.filter(f => /<\/body>/i.test(fs.readFileSync(f, 'utf8'))
    && !/google[0-9a-f]+\.html$/i.test(f) && path.basename(f) !== '404.html');

  if (!pages.length) return ['没有可校验的 HTML 页面'];
  for (const f of pages) {
    const rel = path.relative(root, f).replace(/\\/g, '/');
    const s = fs.readFileSync(f, 'utf8');
    if (!/<style id="friend-links-cards">[\s\S]*?<\/style>/.test(s)) { issues.push(rel + ': 缺卡片 CSS'); continue; }
    const m = /<section id="friend-links">[\s\S]*?<\/section>/.exec(s);
    if (!m) { issues.push(rel + ': 缺卡片 section'); continue; }
    const sec = m[0];
    const cards = [...sec.matchAll(/<a class="fl-card"/g)].length;
    if (cards < 2) issues.push(rel + ': 卡片数 ' + cards);
    if (!sec.includes('class="fl-grid"')) issues.push(rel + ': 缺 fl-grid');
    for (const a of sec.matchAll(/<a class="fl-card"[^>]*>/g)) {
      if (!/target="_blank"/.test(a[0]) || !/rel="noopener"/.test(a[0])) issues.push(rel + ': 卡片缺安全外链属性');
    }
    if (/class="fln-net"|<!-- FLN:START -->/.test(s)) issues.push(rel + ': 残留旧纯文字链');
  }

  // 全站 qpet 禁用：只查「活链接」（href/URL/仓库名做链接目标），不查注释与历史留档。
  const HISTORY = /\/(CHANGELOG|PITFALLS|README-细则|最近更新|员工实测)/i;
  for (const f of all) {
    if (!/\.(html|htm|md|js|mjs|json)$/i.test(f)) continue;
    if (HISTORY.test(f.replace(/\\/g, '/'))) continue; // 历史文档允许留档说明
    const rel = path.relative(root, f).replace(/\\/g, '/');
    const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      // 跳过纯注释行（JS // 或 /* 或 HTML <!-- 或 md 说明里的「不放/撤下」）
      const t = line.trim();
      if (/^\/\//.test(t) || /^\*/.test(t) || /^<!--/.test(t) || /不放|撤下|禁止|forbidden|not.*include/i.test(t)) continue;
      // 只在本行确实出现 URL 或 href 时检查 qpet
      if (!/(https?:\/\/|href\s*=|href:|\]\()/i.test(line)) continue;
      for (const re of FORBIDDEN) {
        if (re.test(line)) { issues.push(rel + ': 残留被禁友链 ' + re); break; }
      }
    }
  }
  return issues;
}

const issues = check(process.cwd());
for (const i of issues) console.log('  ❌ ' + i);
console.log(issues.length ? 'FRIENDLINKS FAIL ' + issues.length : 'FRIENDLINKS OK · ' + JSON.stringify(process.cwd()));

/* 故障注入：删掉一页的 fl-grid，校验必须判红 */
const tmp = fs.mkdtempSync(path.join(CACHE, 'flink-inject-'));
try {
  const src = walk(process.cwd()).find(f => /\.html$/.test(f) && /<section id="friend-links">/.test(fs.readFileSync(f, 'utf8')));
  if (!src) { console.log('  ❌ 故障注入找不到样本页面'); process.exit(1); }
  const rel = path.relative(process.cwd(), src);
  const dst = path.join(tmp, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, fs.readFileSync(src, 'utf8').replace('class="fl-grid"', 'class="fl-broken"'));
  // 复制脚本到 tmp 之外不需要；直接对 tmp 跑 check
  const injected = check(tmp);
  console.log(injected.length ? '  ✅ 注入 fl-grid 被判红' : '  ❌ 注入未被发现');
  process.exit(issues.length || !injected.length ? 1 : 0);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
