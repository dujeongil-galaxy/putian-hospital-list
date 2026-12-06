/* 友链卡片网格校验 + 故障注入。用法：node scripts/verify-friend-cards.mjs（在仓库根目录运行） */
import fs from 'node:fs';
import path from 'node:path';

const CACHE = process.env.TFE_CACHE_DIR || 'D:/WorkBuddy-Cache/tmp';

function htmlFiles(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.git', 'node_modules'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) htmlFiles(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function check(root) {
  const issues = [];
  const files = htmlFiles(root).filter(f => /id="friend-links"/.test(fs.readFileSync(f, 'utf8')));
  if (!files.length) return ['没有找到 id="friend-links" 的页面'];
  for (const f of files) {
    const rel = path.relative(root, f).replace(/\\/g, '/');
    const s = fs.readFileSync(f, 'utf8');
    if (!/<style id="friend-links-cards">[\s\S]*?<\/style>/.test(s)) issues.push(rel + ': 缺卡片 CSS');
    const m = /<section id="friend-links">[\s\S]*?<\/section>/.exec(s);
    if (!m) { issues.push(rel + ': 缺卡片 section'); continue; }
    const sec = m[0];
    const cards = [...sec.matchAll(/<a class="fl-card"/g)].length;
    if (cards < 2) issues.push(rel + ': 卡片数 ' + cards);
    if (/<li\b/.test(sec)) issues.push(rel + ': 仍是列表结构');
    if (!sec.includes('class="fl-grid"')) issues.push(rel + ': 缺 fl-grid');
    for (const a of sec.matchAll(/<a class="fl-card"[^>]*>/g)) {
      if (!/target="_blank"/.test(a[0]) || !/rel="noopener"/.test(a[0])) issues.push(rel + ': 卡片缺安全外链属性');
    }
  }
  const css = fs.readFileSync(files[0], 'utf8');
  if (!css.includes('minmax(220px,1fr)')) issues.push('CSS 缺自适应三列');
  if (!css.includes('.fl-card:hover')) issues.push('CSS 缺 hover 反馈');
  return issues;
}

const issues = check(process.cwd());
for (const i of issues) console.log('  ❌ ' + i);
console.log(issues.length ? 'FRIEND-CARDS FAIL ' + issues.length : 'FRIEND-CARDS OK · ' + htmlFiles(process.cwd()).filter(f => /id="friend-links"/.test(fs.readFileSync(f, 'utf8'))).length + ' pages');

/* 故障注入：删掉一页的 fl-grid，校验必须判红 */
const tmp = fs.mkdtempSync(path.join(CACHE, 'flcard-inject-'));
try {
  const src = htmlFiles(process.cwd()).find(f => /id="friend-links"/.test(fs.readFileSync(f, 'utf8')));
  const rel = path.relative(process.cwd(), src);
  const dst = path.join(tmp, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, fs.readFileSync(src, 'utf8').replace('class="fl-grid"', 'class="fl-broken"'));
  const injected = check(tmp);
  console.log(injected.length ? '  ✅ 注入 fl-grid 被判红' : '  ❌ 注入未被发现');
  process.exit(issues.length || !injected.length ? 1 : 0);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
