# 🔮 K-Saju API — Korean Saju · BaZi (Four Pillars of Destiny) API

[![RapidAPI](https://img.shields.io/badge/RapidAPI-Live-FF6C37?logo=rapidapi&logoColor=white)](https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api)
[![Free tier](https://img.shields.io/badge/Free%20tier-300%20requests%2Fmonth-2ea44f)](https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api/pricing)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0.3-6BA539?logo=openapiinitiative&logoColor=white)](./openapi.json)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-Edge-F38020?logo=cloudflare&logoColor=white)](https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> **Power AI fortune-telling, BaZi, dating-compatibility and K-culture apps in minutes — no 20 years of astrology domain expertise required.**
>
> A deterministic Korean Saju (사주 · Four Pillars of Destiny · BaZi) engine served from Cloudflare's global edge. **Zero LLM calls, zero hallucinations**, sub-10 ms computation, and every label in **English + Korean + Hanja** (`name_en`, `name_ko`, `hanja`).

👉 **Start free on RapidAPI — BASIC plan, 300 requests/month:**  
**https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api**

📖 **Read the launch article on DEV:**  
[Your LLM Is Guessing at Korean Saju (BaZi). A Deterministic API Computes It Right.](https://dev.to/ohtoson/your-llm-is-guessing-at-korean-saju-bazi-a-deterministic-api-computes-it-right-21e1)

---

## Why developers build on K-Saju

- 🧠 **Zero LLM Hallucination** — this is NOT a language model guessing at ancient texts. Pure deterministic math: **VSOP87D** apparent solar longitude for the 24 solar terms and the **KASI** (Korea Astronomy and Space Science Institute) Korean lunar calendar, leap months included. Cross-verified against an independent reference engine over **255 cases / 2,649 assertions** (Ipchun boundaries, all 24 solar terms, leap months, Rat-hour edges, luck cycles, error cases) — 255/255 matched.
- 🗓️ **The edges are handled, not ignored** — the year pillar flips at **Ipchun (입춘)** (not January 1), the month pillar changes at the 12 month-defining solar terms (not the 1st of the month), Korean lunar leap months are validated, and the day boundary is configurable (midnight vs. 23:00, 야자시). An impossible date returns a clear error instead of a plausible-looking wrong chart.
- 🌏 **English + Korean + Hanja JSON** — every stem, branch, ten god, hidden stem, life stage and special star ships as `name_en`, `name_ko` and `hanja`, so one response powers a Seoul dating app and a global ChatGPT bot.
- ⚡ **Sub-10 ms edge speed** — pure arithmetic on Cloudflare Workers across 300+ cities, CORS enabled, no cold starts, no external API dependencies, no per-request AI bill. In our live run: **27 ms median** round-trip to the Worker, **64 ms median** through the RapidAPI gateway (gateway overhead included).
- 💞 **Compatibility that apps actually need** — a two-person 궁합 score with a transparent, audit-ready breakdown: stem combinations (천간합) & clashes (천간충), branch Six-Harmony (육합), Three-Harmony Triads (삼합), Clash (충), Punishment (형), Destruction (파), Harm (해), five-element complementarity, day-master ten-god relation, bilingual summary tags.
- 📅 **Daily pillar for retention loops** — today's 일진 (daily stem-branch) plus an optional personal ten-god reading for any day master. Perfect for push notifications, widgets and streak features.
- 🗓️ **Deep date range** — solar `1900-02-01` ~ `2050-12-31`, Korean lunar `1900` ~ `2050` with leap-month validation, optional True Solar Time correction by birth longitude.
- 💸 **Predictable pricing** — start on the free BASIC plan and scale on flat monthly plans. Every plan is hard-capped by RapidAPI, so there are no surprise overage bills.

---

## Endpoints

All endpoints are `GET`, return JSON, and are served through the RapidAPI gateway.

**Gateway host:** `k-saju-korean-four-pillars-bazi-api.p.rapidapi.com`

| Endpoint | What it returns | Perfect for |
|---|---|---|
| `GET /v1/saju` | Complete Four Pillars chart: pillars, five elements, day master & strength, ten gods (십성), hidden stems (지장간), 12 life stages (12운성), special stars (신살), major luck (대운), annual luck (세운) | AI fortune apps, 만세력 dashboards, character generators |
| `GET /v1/compatibility` | Two-person Saju compatibility (궁합): 0–100 score, rating, audit-ready breakdown, all stem & branch relations, element complementarity, bilingual tags & summary | Dating apps, friendship / match features, couple reports |
| `GET /v1/daily-pillar` | Daily stem-branch (일진) for any date + optional ten-god reading for a day master | Daily horoscope push, home-screen widgets |
| `GET /health` | Service status, version and supported ranges | Monitoring |

The full machine-readable specification is in [`openapi.json`](./openapi.json) (OpenAPI 3.0.3).

### `/v1/saju` parameters

| Parameter | Required | Default | Description |
|---|---|---|---|
| `birth_date` | ✅ | — | `YYYY-MM-DD`. Solar range `1900-02-01` ~ `2050-12-31`; lunar year `1900` ~ `2050` |
| `birth_time` | ✅ unless `time_unknown=true` | — | `HH:MM`, 24-hour, interpreted as **Asia/Seoul (KST)** |
| `time_unknown` | — | `false` | `true` omits the hour pillar (`hour: null`) — no guessing |
| `calendar` | — | `solar` | `solar` or `lunar` (Korean KASI lunar calendar) |
| `is_leap_month` | — | `false` | `true` for a lunar leap month (e.g. 2025 윤6월); must be `false` for solar |
| `gender` | ✅ | — | `male` or `female` — determines 대운 direction (Yang-year male / Yin-year female forward, the rest reverse) |
| `yaza` | — | `true` | Night-Rat hour (야자시): `true` = day pillar changes at midnight; `false` = day changes at 23:00 |
| `day_boundary` | — | `midnight` | Explicit alternative to `yaza`: `midnight` or `23h` |
| `longitude` | — | — | Birth longitude in decimal degrees for True Solar Time correction (4 min per degree from 135°E; Seoul 126.98 ≈ −32 min) |
| `luck_count` | — | `10` | Number of 10-year major luck cycles (1–12) |
| `annual_from` | — | current KST year | First year of the annual luck list |
| `annual_count` | — | `10` | Number of annual luck years (1–20) |

### `/v1/compatibility` parameters

Same birth parameters as `/v1/saju`, for person A and person B, prefixed with `a_` and `b_`:
`a_birth_date`, `a_birth_time`, `a_time_unknown`, `a_calendar`, `a_is_leap_month`, `a_gender`, `a_yaza`, `a_day_boundary`, `a_longitude` — and the same with `b_`.

### `/v1/daily-pillar` parameters

| Parameter | Required | Description |
|---|---|---|
| `date` | — | `YYYY-MM-DD` (KST, `1900-01-01` ~ `2050-12-31`); defaults to today KST |
| `day_master` | — | Day master for a ten-god reading: Hanja `甲`–`癸`, Korean `갑`–`계`, romanization `Gap`…`Gye`, or index `0`–`9` (e.g. `庚`) |

---

## Quickstart

### 1. Subscribe and copy your key

1. Open **https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api**
2. Click **Subscribe to Test** and pick **BASIC — Free (300 requests/month)**
3. Copy your `X-RapidAPI-Key` from the code panel
4. Export it in your shell:

```bash
export RAPIDAPI_KEY="your-rapidapi-key"
```

Every example in [`examples/`](./examples) reads the key from `process.env.RAPIDAPI_KEY` (Node) or `os.environ["RAPIDAPI_KEY"]` (Python) — no key ever lives in code.

### 2. cURL — one complete chart

```bash
curl --get 'https://k-saju-korean-four-pillars-bazi-api.p.rapidapi.com/v1/saju' \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H 'X-RapidAPI-Host: k-saju-korean-four-pillars-bazi-api.p.rapidapi.com' \
  --data-urlencode 'birth_date=1990-05-15' \
  --data-urlencode 'birth_time=14:30' \
  --data-urlencode 'gender=male' \
  --data-urlencode 'annual_from=2026'
```

More ready-to-run calls are in [`examples/curl-examples.sh`](./examples/curl-examples.sh) (`bash examples/curl-examples.sh`).

### 3. JavaScript (Node 18+, Bun, Deno, browsers — plain `fetch`)

```javascript
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const HOST = "k-saju-korean-four-pillars-bazi-api.p.rapidapi.com";

export async function getSaju({ birthDate, birthTime, gender, calendar = "solar", leapMonth = false }) {
  const params = new URLSearchParams({
    birth_date: birthDate,
    birth_time: birthTime,
    gender,
    calendar,
    is_leap_month: String(leapMonth),
  });

  const res = await fetch(`https://${HOST}/v1/saju?${params}`, {
    headers: {
      "X-RapidAPI-Key": RAPIDAPI_KEY,
      "X-RapidAPI-Host": HOST,
    },
  });

  if (!res.ok) {
    const { error } = await res.json(); // { code, message, details }
    throw new Error(`${res.status} ${error.code}: ${error.message}`);
  }
  return res.json();
}

const chart = await getSaju({ birthDate: "1990-05-15", birthTime: "14:30", gender: "male" });

console.log(
  Object.entries(chart.pillars)
    .map(([position, p]) => `${position}: ${p.hanja} (${p.name_en})`)
    .join(" | ")
);
// year: 庚午 (Gyeong-O) | month: 辛巳 (Sin-Sa) | day: 庚辰 (Gyeong-Jin) | hour: 癸未 (Gye-Mi)

console.log(chart.day_master.name_en, chart.day_master.strength.verdict_en); // Gyeong Balanced
console.log(chart.elements.missing, chart.luck.direction.en);              // [ 'wood' ] Forward
```

Run the complete version: `node examples/saju-chart.mjs` (optional args: `1990-05-15 14:30 male`).

Compatibility in one more call: [`examples/compatibility.mjs`](./examples/compatibility.mjs)

```javascript
const match = await getCompatibility(
  { birthDate: "1990-05-15", birthTime: "14:30", gender: "male" },
  { birthDate: "1992-08-21", birthTime: "09:10", gender: "female" }
);

console.log(match.compatibility.score, match.compatibility.rating.en, match.compatibility.rating.ko);
// 59 Warm Match 좋은 궁합
```

### 4. Python (`requests`)

```python
import os
import requests

HOST = "k-saju-korean-four-pillars-bazi-api.p.rapidapi.com"
RAPIDAPI_KEY = os.environ["RAPIDAPI_KEY"]


def get_saju(birth_date, birth_time, gender, calendar="solar", leap_month=False):
    resp = requests.get(
        f"https://{HOST}/v1/saju",
        headers={"X-RapidAPI-Key": RAPIDAPI_KEY, "X-RapidAPI-Host": HOST},
        params={
            "birth_date": birth_date,
            "birth_time": birth_time,
            "gender": gender,
            "calendar": calendar,
            "is_leap_month": str(leap_month).lower(),
            "annual_from": 2026,
        },
        timeout=15,
    )
    if not resp.ok:
        err = resp.json().get("error", {})
        raise RuntimeError(f"{resp.status_code} {err.get('code')}: {err.get('message')}")
    return resp.json()


chart = get_saju("1990-05-15", "14:30", "male")
print(chart["pillars"]["day"]["hanja"], chart["day_master"]["strength"]["verdict_en"])  # 庚辰 Balanced
```

Daily pillar script: [`examples/daily_pillar.py`](./examples/daily_pillar.py) (optional args: `2026-12-20 庚`).

---

## Sample response — `GET /v1/saju` (abridged)

```json
{
  "ok": true,
  "service": "k-saju-api",
  "version": "1.0.0",
  "input": {
    "calendar": "solar",
    "date": "1990-05-15",
    "time": "14:30",
    "gender": "male",
    "is_leap_month": false,
    "day_boundary": "midnight"
  },
  "calendar": {
    "solar_date": "1990-05-15",
    "lunar_date": {
      "year": 1990,
      "month": 4,
      "day": 21,
      "is_leap_month": false,
      "formatted": "1990년 4월 21일"
    }
  },
  "chart_meta": {
    "saju_year": 1990,
    "saju_year_stem_branch": "庚午",
    "current_solar_term": {
      "name_ko": "입하",
      "name_en": "Start of Summer",
      "hanja": "立夏",
      "start_kst": "1990-05-06 03:35"
    },
    "next_solar_term": {
      "name_ko": "소만",
      "name_en": "Grain Full",
      "hanja": "小滿",
      "start_kst": "1990-05-21 16:37"
    }
  },
  "pillars": {
    "year": {
      "hanja": "庚午",
      "name_ko": "경오",
      "name_en": "Gyeong-O",
      "stem_ten_god": { "name_ko": "비견", "name_en": "Friend", "hanja": "比肩" },
      "branch_ten_god": { "name_ko": "정관", "name_en": "Direct Officer", "hanja": "正官" },
      "twelve_stage": { "name_ko": "목욕", "name_en": "Bath", "hanja": "沐浴" }
    },
    "month": { "hanja": "辛巳", "name_ko": "신사", "name_en": "Sin-Sa" },
    "day":   { "hanja": "庚辰", "name_ko": "경진", "name_en": "Gyeong-Jin" },
    "hour":  { "hanja": "癸未", "name_ko": "계미", "name_en": "Gye-Mi" }
  },
  "day_master": {
    "hanja": "庚",
    "name_en": "Gyeong",
    "element": { "name_en": "Metal", "key": "metal" },
    "day_pillar": "庚辰",
    "strength": { "percent": 51.5, "verdict_en": "Balanced", "verdict_ko": "중화", "level": "balanced" }
  },
  "elements": {
    "visible": {
      "wood":  { "count": 0, "percentage": 0 },
      "fire":  { "count": 2, "percentage": 25 },
      "earth": { "count": 2, "percentage": 25 },
      "metal": { "count": 3, "percentage": 37.5 },
      "water": { "count": 1, "percentage": 12.5 }
    },
    "dominant": { "name_en": "Metal", "key": "metal" },
    "missing": ["wood"]
  },
  "luck": {
    "direction": { "ko": "순행", "en": "Forward" },
    "reference_term": { "name_en": "Grain in Ear", "name_ko": "망종", "hanja": "芒種" },
    "days_to_term": 21.72,
    "start_age": 7.24,
    "major": [
      {
        "index": 1,
        "pillar": { "hanja": "壬午", "name_en": "Im-O" },
        "start_age": 7.24,
        "end_age": 17.24,
        "start_year": 1997,
        "end_year": 2006,
        "stem_ten_god": { "name_ko": "식신", "name_en": "Eating God", "hanja": "食神" }
      }
    ],
    "annual": [
      {
        "year": 2026,
        "age": 36,
        "pillar": { "hanja": "丙午", "name_en": "Byeong-O" },
        "stem_ten_god": { "name_ko": "편관", "name_en": "Seven Killings", "hanja": "偏官" }
      }
    ]
  }
}
```

Every response is deterministic (no LLM involved) — the same birth input always returns the same chart.

### Sample response — `GET /v1/compatibility` (abridged)

```json
{
  "ok": true,
  "service": "k-saju-api",
  "version": "1.0.0",
  "compatibility": {
    "score": 59,
    "rating": { "key": "good", "en": "Warm Match", "ko": "좋은 궁합" },
    "breakdown": {
      "base": 50,
      "stem_combinations": 5,
      "stem_clashes": 0,
      "branch_six_harmony": 6,
      "branch_triads": 0,
      "branch_clashes": 0,
      "branch_punishments": -4,
      "branch_destruction": -3,
      "branch_harm": 0,
      "element_complementarity": 2,
      "day_master_relation": 3
    },
    "tags": [
      { "en": "Heavenly Stem Combination (천간합) — natural affinity", "ko": "천간합 — 자연스러운 끌림" },
      { "en": "Six-Harmony Branch (육합) — effortless closeness", "ko": "육합 — 가까워지는 묵은 인연" },
      { "en": "Punishment (형) — push-and-pull tension; communicate openly", "ko": "형 — 밀고 당기는 긴장, 대화가 열쇠" }
    ]
  }
}
```

The score is symmetric (swapping A and B returns the same score), and `breakdown` shows every point that was added or removed — so you can tell users *why* two people match instead of hiding behind a black box.

### Sample response — `GET /v1/daily-pillar` (abridged)

```json
{
  "ok": true,
  "service": "k-saju-api",
  "version": "1.0.0",
  "date": "2026-12-20",
  "day_of_week": { "index": 0, "en": "Sunday", "ko": "일요일" },
  "lunar_date": { "year": 2026, "month": 11, "day": 12, "is_leap_month": false, "formatted": "2026년 11월 12일" },
  "daily_pillar": {
    "hanja": "戊辰",
    "name_ko": "무진일",
    "name_en": "Mu-Jin Day",
    "stem": { "hanja": "戊", "name_ko": "무", "name_en": "Mu" },
    "branch": { "hanja": "辰", "name_ko": "진", "name_en": "Jin", "animal_en": "Dragon", "animal_ko": "용" }
  },
  "day_master_relation": {
    "stem_ten_god": { "name_ko": "편인", "name_en": "Indirect Resource", "hanja": "偏印" },
    "branch_ten_god": { "name_ko": "상관", "name_en": "Hurting Officer", "hanja": "傷官" },
    "twelve_stage": { "name_ko": "양", "name_en": "Nurturing", "hanja": "養" }
  }
}
```

`day_master` accepts Hanja (`甲`–`癸`), Korean (`갑`–`계`), romanization (`Gap`…`Gye`) or an index `0`–`9`, so store the user's day master once from `/v1/saju` and pass it every day.

---

## Edge cases that make the difference

**Ipchun boundary — 2026-02-04 (Ipchun starts at 05:02 KST)**

| Birth time | Year pillar | Month pillar |
|---|---|---|
| `04:50` | 乙巳 | 己丑 |
| `05:10` | 丙午 | 庚寅 |

**Lunar leap month** — `calendar=lunar&is_leap_month=true&birth_date=2025-06-01&birth_time=23:30&gender=female` resolves to solar `2025-07-25` (2025년 윤6월 1일). Ask for a leap month that does not exist that year and you get a clear error instead of a fake chart:

```json
{
  "ok": false,
  "error": {
    "code": "INVALID_LEAP_MONTH",
    "message": "Year 2025 has no leap month 7 (its leap month is 6).",
    "details": { "parameter": "birth_date", "value": "2025-07-01", "year": 2025, "month": 7, "leapMonthOfYear": 6 }
  }
}
```

### Error format

```json
{ "ok": false, "error": { "code": "INVALID_DATE", "message": "...", "details": {} } }
```

| Status | Codes |
|---|---|
| 400 | `MISSING_PARAMETER`, `INVALID_PARAMETER`, `INVALID_DATE`, `METHOD_NOT_ALLOWED` |
| 422 | `DATE_OUT_OF_RANGE`, `INVALID_LUNAR_DATE`, `INVALID_LEAP_MONTH` |
| 404 | `NOT_FOUND` |

All dates and times are interpreted as **Asia/Seoul (KST, UTC+9)**. Timezone conversion is the caller's responsibility.

---

## What you can build with it

- **AI Saju / Tarot chatbots** — let the LLM write the reading, not the math. Call `/v1/saju` first, pass the JSON as a tool result to GPT or Claude, and prompt: *"Explain this chart in a warm, insightful tone."* The pillars in your answer will finally be right.
- **Dating apps and compatibility features** — a 0–100 score with transparent reasoning and bilingual tags for Korean 궁합 matching.
- **Daily fortune widgets and push notifications** — `/v1/daily-pillar` with the user's day master gives you a personalized daily card in one call.
- **K-drama / K-pop fan apps** — character birth charts, idol birthday specials, compatibility games.
- **Korean 만세력 dashboards and astrology SaaS** — skip the VSOP87D ephemeris, the lunar table and the edge-case bug hunt.

A tool-call pattern that works well:

```javascript
const chart = await getSaju({ birthDate: "1990-05-15", birthTime: "14:30", gender: "male" });

const reply = await chat.complete({
  system: "You are a warm Korean Saju reader. Use ONLY the chart JSON provided; never calculate pillars yourself.",
  user: `Birth chart JSON:\n${JSON.stringify(chart)}\n\nWrite a short, encouraging reading.`,
});
```

---

## Pricing

| Plan | Price | Requests / month |
|---|---|---|
| **BASIC** | **Free** | **300** |
| PRO | $9 / month | 25,000 |
| ULTRA | $29 / month | 150,000 |
| MEGA | $79 / month | 500,000 |

All plans are **hard-capped** by RapidAPI, so there are no surprise overage bills — and no AI inference costs eating your margin.

👉 **[Subscribe to K-Saju API on RapidAPI — start free](https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api)**

---

## Also from the same stack

Working with Korean dates in the same app? **Korea Business Days & Lunar Calendar API** covers public holidays, substitute holidays, election days, business-day arithmetic and Korean lunar ↔ solar conversion (2024–2028 holidays, lunar 1000–2050):

👉 **[Korea Business Days & Lunar Calendar API on RapidAPI](https://rapidapi.com/ohtoson/api/korea-business-days-lunar-calendar-api)**

---

## Repository contents

```
.
├── README.md
├── LICENSE                      # MIT — covers the client examples and docs only
├── openapi.json                 # OpenAPI 3.0.3 specification
└── examples/
    ├── curl-examples.sh         # bash + curl: /v1/saju, /v1/compatibility, /v1/daily-pillar
    ├── saju-chart.mjs           # Node 18+ fetch: full Four Pillars chart
    ├── compatibility.mjs        # Node 18+ fetch: two-person 궁합 score
    └── daily_pillar.py          # Python requests: daily 일진 + day-master reading
```

> **Note:** this repository contains only documentation and client examples. The API service itself is hosted and operated through RapidAPI; source code for the engine is not part of this repository. Use of the API is subject to the RapidAPI listing's terms.

---

## License

Client examples and documentation in this repository are released under the [MIT License](./LICENSE).

Charts are deterministic calculations provided as-is for entertainment and informational purposes, without warranty of any kind. Please use the API lawfully and fairly, and do not resell raw API access or abuse rate limits.
