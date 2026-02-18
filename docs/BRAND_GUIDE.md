# CopySnap Brand Guide

## 1. Brand Identity

- **Name**: CopySnap (카피스냅)
- **Tagline**: "스냅 한 번에, 팔리는 카피"
- **Concept**: 스냅 사진을 찍듯 순식간에 마케팅 카피를 생성한다는 직관적 메타포
- **Personality**: 빠르고(Fast), 트렌디하고(Trendy), 자신감 있는(Confident)

## 2. Color Palette

### Primary — Electric Gradient
MZ 세대가 선호하는 바이브한 그라디언트를 메인 액센트로 사용

| Token | Hex | Usage |
|---|---|---|
| `--brand-primary` | `#7C3AED` | Violet — 주 액센트, CTA 배경 |
| `--brand-secondary` | `#EC4899` | Pink — 그라디언트 끝점, 하이라이트 |
| `--brand-gradient` | `linear-gradient(135deg, #7C3AED, #EC4899)` | 그라디언트 — CTA 버튼, 로고 백그라운드 |

### Neutral — Dark Mode First
다크모드를 기본값으로, 라이트모드를 보조로 설계

| Token | Dark Mode | Light Mode | Usage |
|---|---|---|---|
| `--bg-primary` | `#09090B` | `#FFFFFF` | 메인 배경 |
| `--bg-secondary` | `#18181B` | `#F4F4F5` | 카드, 입력 필드 배경 |
| `--bg-tertiary` | `#27272A` | `#E4E4E7` | 호버, 액티브 상태 |
| `--text-primary` | `#FAFAFA` | `#09090B` | 본문 텍스트 |
| `--text-secondary` | `#A1A1AA` | `#71717A` | 보조 텍스트 |
| `--border` | `#27272A` | `#E4E4E7` | 구분선, 카드 테두리 |

### Semantic
| Token | Hex | Usage |
|---|---|---|
| `--success` | `#22C55E` | 복사 완료, 저장 성공 |
| `--warning` | `#F59E0B` | 주의, 제한 안내 |
| `--error` | `#EF4444` | 에러, 유효성 실패 |

## 3. Typography

| Role | Font | Weight | Size (mobile / desktop) |
|---|---|---|---|
| 한글 본문 | Pretendard | 400, 500, 600, 700 | 14px / 16px |
| 영문 / 코드 | Geist Sans | 400, 500, 600 | 14px / 16px |
| 제목 (H1) | Pretendard | 700 | 24px / 32px |
| 제목 (H2) | Pretendard | 600 | 20px / 24px |
| 캡션 / 라벨 | Pretendard | 500 | 12px / 13px |

## 4. Logo Mark

- 텍스트 로고: **CopySnap** (Geist Sans Bold) + ⚡ 아이콘 (Lucide `Zap`)
- 그라디언트 배경의 라운드 사각형(12px radius) 안에 ⚡ 아이콘
- 모바일 헤더: 아이콘 + "CopySnap" 텍스트 (컴팩트)
- 파비콘: ⚡ 아이콘 단독 (32×32)

## 5. Design Tokens (Tailwind)

```
border-radius: rounded-xl (12px), rounded-2xl (16px)
shadow: shadow-sm (카드), shadow-lg (모달)
transition: transition-all duration-200
spacing: 4px 단위 (p-1, p-2, p-3, p-4 ...)
```

## 6. Tone of Voice (앱 내 마이크로카피)

- 친근한 반말 + 존댓말 혼용 (MZ 감성): "카피 생성 중..." / "완성! 바로 복사해보세요"
- 이모지 적극 활용: ✨ 생성하기, 📋 복사 완료, 🔥 인기 프리셋
- 빈 상태: 위트 있는 문구 ("아직 아무것도 없네요. 첫 카피를 스냅해볼까요? 📸")
