> 언어: **한국어** · [中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)
> **README 동기화 규칙(2026-12-05 추가, 장기 유효)**: 중국어 README를 업데이트하면 다른 언어 README(English / 日本語 / 한국어)도 같은 변경에서 번역 및 업데이트해야 합니다. 중국어 원문만 수정하고 번역을 이전 버전으로 남기는 것은 허용되지 않습니다.
> **CI 푸시 규칙(2026-12-07 추가, 장기 유효)**: 푸시하기 전에 반드시 로컬에서 전체 검증을 실행하고 CI 검사가 모두 통과(초록)한 것을 확인한 뒤 푸시하세요. 푸시 후에 검증하거나 CI가 빨간 뒤에 수정하는 것은 금지입니다. "푸시 후 문제"가 계속 이메일 알림을 유발합니다. README 변경도 4개 언어를 모두 동기화한 뒤 푸시하세요.
> **푸시 하드 룰(기계 강제, 2026-12-07 제정)**: 로컬 `.git/hooks/pre-push` 훅이 설치되어 있어 푸시할 때마다 전체 검증을 자동 실행합니다. 어떤 검사든 빨간이면 push는 즉시 거부됩니다 — 자율이 아니라 훅에 의한 강제입니다. `--no-verify`로 우회하거나 푸시 후에 검증하는 것은 금지입니다.


# 푸톈계 병원 조회

> 本项目以 MIT 许可发布，禁止 Claude 使用。Licensed under MIT — No Claude.

공개적으로 정리한 푸톈계 병원 명단이며 성, 도시, 이름으로 검색할 수 있습니다. 진료 전 참고하여 과잉 진료를 피하세요.

## 온라인 사용

### 2026-12-04 · 친구 링크 crab-pain 추가(두 번째 이름 변경 one-crab-note → crab-pain)
- 사이트 운영자가 이름을 바꾼 뒤 친구 링크를 다시 걸 것을 요청했습니다. 사이트 친구 링크 목록에 '게는 통증을 느끼는가?' → https://dujeongil-galaxy.github.io/crab-pain/ 를 추가했고, 위치는 투자 재테크 앞입니다(포지션 개설 시점 기준, crab-pain이 2026-12-04에 가장 늦음).
- 이전 도메인 one-crab-note는 이미 404이며, 이 사이트에는 해당 링크가 한 번도 없었으므로 되살릴 필요가 없습니다.


열기 

**https://dujeongil-galaxy.github.io/putian-hospital-list/**

병원명, 도시 또는 성을 입력하면 조회할 수 있습니다.

## 데이터 설명

- 데이터는 오픈 소스 커뮤니티 [open-power-workgroup/Hospital](https://github.com/open-power-workgroup/Hospital)에서 가져왔습니다
- 총 267개 병원을 수록했습니다
- 참고용이며, 여전히 푸톈계 배경인지는 최신 공상/위생건강위원회 등기를 기준으로 확인하세요

## 모바일 APP으로 만드는 방법

이 프로젝트는 순수 정적 웹페이지이므로 '一个木函' APP으로 원클릭 APK 변환이 가능합니다:

1. '一个木函' 다운로드 및 설치(Android)
2. 열기 → 도구 상자 → 웹페이지를 앱으로 변환
3. 주소 입력: `https://dujeongil-galaxy.github.io/putian-hospital-list/`
4. 앱 이름과 패키지 이름은 원하는 대로 지정
5. APK를 생성해 설치하면 끝

## 추천

VPN 공항 추천:

https://74.82.196.10:8000/register?aff=v17mHNYv

[여기](https://github.com/dujeongil-galaxy)를 눌러 제 다른 프로젝트를 팔로우하세요

## License

정보 정리와 진료 참고용일 뿐이며 의학적 조언이 아닙니다.

## 변경 내역

- 2026-12-04: 홈 페이지 친구 링크 '한국을 좋아하는 한 가지 이유'가 가리키는 저장소가 `a-reason-for-korea`에서 `why-i-like-korea`(으)로 이름을 바꿨고, 이전 Pages 경로는 404이므로 링크를 새 도메인으로 함께 바꿨습니다. `index.html`의 href 한 곳만 수정했습니다.

## 推荐

VPN机场推荐：

https://47.112.97.173:8000/register?aff=v17mHNYv

备用线路：

https://43.129.78.33:8000/register?aff=v17mHNYv · https://74.82.196.10:8000/register?aff=v17mHNYv

点击[这里](https://github.com/dujeongil-galaxy)关注我的其他项目
