## 2026-12-15 · 1fb3f91 · 友链区套用根仓库分类模板

- 站长统一模板：把本站友链区从旧平铺网格换成根仓库的四分类卡片模板——教程·工具·理财 / 安全·维权·应急 / 社会事件·公共议题 / 数据·观察·随笔，左侧 sticky 分类导航（手机端横排），组内按加入时间从旧到新。
- 本站不推本站：剔除指向本站自身的友链卡片，分类计数与导航计数相应减 1；"查看源码"按钮仍指向本站仓库。

- 全量校验通过（friendlinks / friend-cards / i18n / readme-i18n）。

## 2026-12-10 · 新增 Android 每日打卡提醒友链

- 全站友链区新增 https://github.com/dujeongil-galaxy/android-daily-checkin-reminder，与账号下其他仓库相互挂链；多语页面按语种显示卡片文案。
- 该仓库为纯 Android 源码、无 GitHub Pages，按约定挂 GitHub 仓库页。

## 2026-12-10 · 新增 Visa / Mastercard 多币种余额账本友链

- 全站友链区新增 https://github.com/dujeongil-galaxy/visa-mastercard-balance-ledger，与账号下其他仓库相互挂链；多语页面按语种显示卡片文案。
- WorkBuddy 托管项目按站长约定只挂 GitHub 仓库页，不挂托管域名。

# CHANGELOG

## 2026-12-10 · abb2bd9 · 全站源码按钮 + 暴力年检链接修正

- 每个网页挂指向本仓库 GitHub 的源码按钮（a[data-src-btn="1"]），四语文案；新增 verify-friendlinks.mjs 断言 + 故障注入（删按钮必判红）。
- 友链清单里暴力年检从 Pages 改 GitHub 仓库链接。

## 2026-12-10 · 9ceccdb · 全站统一友链卡片

- 所有网页页脚统一为卡片式友链（17 个账号内项目互推，按页面语言显示四语文案，跳过本站自身）。
- 删除此前批量插入的纯文字链区块；全站禁止 qpet，新增 scripts/verify-friendlinks.mjs 机器断言（含故障注入）。

## 2026-12-06 · 友链卡片网格（4010316）

- 友链从单列列表改为三列自适应卡片网格（圆角、边框、悬停反馈），链接与文案不变。
- 新增 `scripts/verify-friend-cards.mjs`：校验卡片结构与安全外链属性，并注入故障确认判红。

