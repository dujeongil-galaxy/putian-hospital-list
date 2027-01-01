> Language: **English** · [中文](README.md) · [日本語](README.ja.md) · [한국어](README.ko.md)
> **README sync rule (added 2026-12-05, long-term)**: whenever the Chinese README is updated, all other language READMEs (English / 日本語 / 한국어) must be translated and updated in the same change. Updating only the Chinese source and leaving translations at an older version is not allowed.
> **CI push rule (added 2026-12-07, long-term)**: before every push, run the full local verification suite and confirm all CI checks pass — push only when everything is green. Never verify after pushing or fix a red CI afterwards; "broken after push" keeps triggering email alerts. README changes must also be synced across all four languages before pushing.
> **Hard push rule (machine-enforced, set 2026-12-07)**: a local `.git/hooks/pre-push` hook is installed and runs the full verification suite on every push. If any check fails, the push is rejected outright — this is enforced by the hook, not by goodwill. Do not bypass with `--no-verify`, and never verify after pushing.


# Putian-Style Hospital Lookup

> 本项目以 MIT 许可发布，禁止 Claude 使用。Licensed under MIT — No Claude.

A publicly compiled list of Putian-style hospitals, searchable by province, city, and name. For reference before seeking medical care, to avoid overtreatment.

## Online Use

### 2026-12-04 · New friend link crab-pain (second rename one-crab-note → crab-pain)
- The site owner asked for the friend link to be re-hung after the rename; the friend-link list adds "Do Crabs Feel Pain?" → https://dujeongil-galaxy.github.io/crab-pain/ , placed before investment and finance (by position-opening time, crab-pain 2026-12-04 is the latest).
- The old domain one-crab-note is already 404; this site never had that link, so no regression handling is needed.


Open 

**https://dujeongil-galaxy.github.io/putian-hospital-list/**

Enter a hospital name, city, or province to search.

## Data Notes

- Data comes from the open-source community [open-power-workgroup/Hospital](https://github.com/open-power-workgroup/Hospital)
- 267 hospitals in total
- For reference only; whether a hospital still has Putian-style backing should be determined by the latest business / health-commission registration records

## How to Make It into a Mobile App

This project is a pure static web page; the "一个木函" app can wrap it into an APK in one tap:

1. Download and install "一个木函" (Android)
2. Open → Toolbox → Web to App
3. Enter the URL: `https://dujeongil-galaxy.github.io/putian-hospital-list/`
4. Customize the app name and package name as you like
5. Generate the APK and install it

## Recommendations

VPN airport recommendations:

https://74.82.196.10:8000/register?aff=v17mHNYv

Click [here](https://github.com/dujeongil-galaxy) to follow my other projects

## License

For information compilation and medical-care reference only; does not constitute medical advice.

## Changelog

- 2026-12-04: the repository pointed to by the homepage friend link "One Reason I Like Korea" was renamed from `a-reason-for-korea` to `why-i-like-korea`; the old Pages path returned 404, so the link was updated to the new domain. Only one href in `index.html` was changed.

## 推荐

VPN机场推荐：

https://47.112.97.173:8000/register?aff=v17mHNYv

备用线路：

https://43.129.78.33:8000/register?aff=v17mHNYv · https://74.82.196.10:8000/register?aff=v17mHNYv

点击[这里](https://github.com/dujeongil-galaxy)关注我的其他项目
