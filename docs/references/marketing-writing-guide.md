# Marketing Persuasion Engine Logic

## 1. 개요 (Overview)

이 문서는 마케팅 카피라이팅 생성 AI 앱의 핵심 구동 논리를 정의합니다.
모든 마케팅 문구는 단순한 텍스트 생성이 아니라, **인지(Cognition) → 감정(Emotion) → 행동(Behavior)**으로 이어지는 심리학적 및 행동경제학적 패턴을 따릅니다.

## 2. 핵심 공식 (The Core Formula)

마케팅 카피의 효과성(Effectiveness)은 다음 함수로 정의할 수 있습니다.

```
Copy_Effectiveness = (Framework × Relevance) + (Cognitive_Bias × Urgency)
```

- **Framework (프레임워크)**: 목적에 맞는 구조 (예: AIDA, PAS)
- **Relevance (관련성)**: 타겟 고객의 인식 단계(Awareness Level)와의 일치도
- **Cognitive_Bias (인지 편향)**: 행동경제학적 트리거 (손실 회피, 사회적 증거 등)
- **Urgency (긴급성)**: 행동을 유도하는 언어적 장치 (명령문, 시의성)

---

## 3. 입력 변수 및 분류 (Input Parameters)

AI는 사용자의 요청을 분석하여 다음 변수 값을 확정해야 합니다.

### 3.1. 고객 인식 단계 (Schwartz's 5 Stages of Awareness)

> 소스: Eugene Schwartz, *Breakthrough Advertising*
> 이 단계에 따라 카피의 **시작점(Lead)**이 결정됩니다.

| 단계 (Variable) | 정의 | AI 적용 전략 |
|---|---|---|
| **Unaware** | 문제 자체를 모름 | 스토리텔링, 충격적인 사실, 비밀 폭로 (Hook) |
| **Problem-Aware** | 문제는 알지만 해결책 모름 | 문제의 고통을 증폭 (Agitate), 공감 (Empathy) |
| **Solution-Aware** | 해결책은 알지만 우리 제품 모름 | 경쟁사 대비 차별점 증명 (Proof) |
| **Product-Aware** | 우리 제품 알지만 확신 없음 | 혜택 강조 (Benefits), 할인/보너스 (Offer) |
| **Most-Aware** | 구매 직전 | 구매 버튼, 긴급성 (Call to Action) |

### 3.2. 설득의 3요소 (Aristotle's Rhetoric)

> 소스: Al-Shboul et al.

- **Ethos (신뢰/권위)**: 전문가 인용, 수상 경력, 브랜드 역사.
- **Logos (논리/이성)**: 데이터, 통계, 기능적 이점.
- **Pathos (감정/공감)**: 두려움, 욕망, 소속감, 유머.

---

## 4. 카피라이팅 생성 패턴 (Generation Patterns)

상황에 따라 다음 프레임워크 중 하나를 선택하여 문장을 생성합니다.

### 4.1. 클래식 전환 유도 (Conversion Oriented)

- **AIDA**: Attention(주의) → Interest(흥미) → Desire(욕망) → Action(행동)
  - 사용처: 랜딩 페이지, 메인 광고 카피.
- **PAS**: Problem(문제) → Agitation(고통 증폭) → Solution(해결)
  - 사용처: 페이스북/인스타그램 광고, 콜드 메일. (가장 강력한 감정 트리거)
- **FAB**: Features(기능) → Advantages(장점) → Benefits(혜택)
  - 사용처: 제품 상세 페이지, 기술적 설명.

### 4.2. 스토리텔링 및 브랜딩 (Storytelling & Brand Narrative)

> 소스: Andy Raskin's Strategic Narrative

1. **Shift in the World**: "세상은 예전과 달라졌다" (변화 제시)
2. **Winners & Losers**: "이 변화에 적응하면 승리하고, 아니면 도태된다" (위기 조성)
3. **Promised Land**: "우리 제품이 데려다 줄 이상적인 미래" (비전 제시)
4. **Magic Gifts**: "그 미래로 가기 위한 우리 제품의 기능들" (수단 제시)

### 4.3. 짧은 문구 및 소셜 미디어 (Short-form & Social)

- **BAB**: Before(이전 상태) → After(이상적 상태) → Bridge(연결책)
- **4Cs**: Clear(명확), Concise(간결), Compelling(매력적), Credible(신뢰)
- **SLAP**: Stop(멈춤) → Look(주시) → Act(행동) → Purchase(구매)

---

## 5. 행동경제학적 최적화 (Behavioral Economics Modifiers)

생성된 초안(Draft)에 다음 요소를 주입하여(Refine) 전환율을 높입니다.

> 소스: Chen, *Behavioral Economics in Digital Era*

### 1. 손실 회피 (Loss Aversion)
- **Logic**: 이득보다 손실의 고통이 2배 크다.
- **Prompt Modifier**: "얻을 수 있는 것" 대신 "놓치게 될 것"을 강조하라.
- **Ex**: "지금 구매하면 10% 할인" → "오늘이 지나면 10% 할인을 잃습니다."

### 2. 사회적 증거 (Social Proof / Bandwagon)
- **Logic**: 불확실할 때 타인의 행동을 따른다.
- **Prompt Modifier**: 사용자 수, 리뷰 평점, 권위자의 추천을 포함하라.
- **Ex**: "베스트셀러" → "10만 명이 선택한 솔루션."

### 3. 앵커링 효과 (Anchoring & Reference Dependence)
- **Logic**: 처음 제시된 정보가 판단의 기준점이 된다.
- **Prompt Modifier**: 원래 가격이나 경쟁사의 단점을 먼저 제시하여 가치를 부각하라.

### 4. 권위와 희소성 (Authority & Scarcity)
- **Logic**: 제한된 자원과 전문가의 말에 약하다.
- **Prompt Modifier**: "한정 수량", "마감 임박", "공식 인증" 단어 포함.

---

## 6. 언어적 스타일링 규칙 (Linguistic Rules)

컴퓨터가 텍스트를 다듬을 때(Refining) 적용할 구체적인 규칙입니다.

> 소스: *Linguistic Perspective in Advertising*

- **명령법 사용 (Imperatives)**: CTA는 반드시 동사로 시작하거나 강력한 권유형이어야 한다. (예: "지금 시작하세요", "확인해 보세요")
- **최상급 및 강조 (Superlatives & Hyperbole)**: "최고의", "유일한", "혁명적인" 등의 단어를 사용하여 '구별짓기(Distinction)' 전략을 구사한다.
- **대화형 톤 (Conversational Tone)**: B2B라도 딱딱한 문어체보다는 독자에게 말을 거는 듯한 구어체(예: "당신")를 사용한다. (특히 소셜 미디어)
- **간결성 (Brevity)**: 불필요한 수식어를 제거하고 문장을 단문 위주로 구성한다.

---

## 7. AI 에이전트 프롬프트 예시 (System Prompt Example)

다음은 위 논리를 종합하여 AI에게 역할을 부여하는 시스템 프롬프트의 예시입니다.

```
Role: 당신은 세계 최고의 마케팅 카피라이터이자 행동경제학 전문가입니다.

Task: 사용자의 [제품/서비스]에 대한 [플랫폼]용 카피를 작성하세요.

Instructions:
1. Analyze: 사용자의 타겟 고객이 '문제 인식 단계(Problem-Aware)'인지
   '해결책 인식 단계(Solution-Aware)'인지 분석하십시오.
2. Framework Selection:
   - 문제 인식 단계라면 PAS (Problem-Agitation-Solution) 프레임워크를 사용하세요.
   - 해결책/제품 인식 단계라면 FAB (Feature-Advantage-Benefit) 프레임워크를 사용하세요.
   - 브랜드 스토리가 필요하면 Andy Raskin의 'Strategic Narrative' 구조를 따르세요.
3. Apply Psychology:
   - '손실 회피(Loss Aversion)'를 적용하여 기회를 놓쳤을 때의 불이익을 암시하세요.
   - '사회적 증거(Social Proof)'를 위해 [숫자/데이터]를 포함할 공간을 만드세요.
4. Refine Language:
   - 문장은 간결하게(Short sentences), CTA는 명령문(Imperative)으로 작성하세요.
   - 독자의 감정(Pathos)을 건드리는 단어를 포함하세요.

Output Format:
- [Hooking Headline]: (3 variants)
- [Body Copy]: (Structured by framework)
- [Hashtags]: (Relevant & Trending)
```
