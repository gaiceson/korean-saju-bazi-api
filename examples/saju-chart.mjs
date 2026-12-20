#!/usr/bin/env node
//
// K-Saju API — complete Four Pillars (Saju / BaZi) chart
//
// Requirements: Node.js 18+ (global fetch), no dependencies.
// Usage:
//   export RAPIDAPI_KEY="your-rapidapi-key"
//   node examples/saju-chart.mjs [birth_date] [birth_time] [gender]
//   node examples/saju-chart.mjs 1990-05-15 14:30 male
//
// Free key (300 requests/month): https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api

const HOST = "k-saju-korean-four-pillars-bazi-api.p.rapidapi.com";
const BASE_URL = `https://${HOST}`;

const [birthDate = "1990-05-15", birthTime = "14:30", gender = "male"] = process.argv.slice(2);

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
if (!RAPIDAPI_KEY) {
  console.error("Missing RAPIDAPI_KEY. Export it first: export RAPIDAPI_KEY=\"your-rapidapi-key\"");
  process.exit(1);
}

/**
 * Fetch a full Saju chart from /v1/saju.
 * @param {object} opts
 * @param {string} opts.birthDate  YYYY-MM-DD (solar, or lunar when calendar="lunar")
 * @param {string} [opts.birthTime] HH:MM (KST) — omit when timeUnknown is true
 * @param {string} opts.gender     "male" | "female"
 * @param {string} [opts.calendar] "solar" (default) | "lunar"
 * @param {boolean} [opts.leapMonth] true for a lunar leap month
 * @param {boolean} [opts.timeUnknown] true to omit the hour pillar
 * @param {number} [opts.annualFrom] first year of the annual luck list
 */
export async function getSaju({
  birthDate,
  birthTime,
  gender,
  calendar = "solar",
  leapMonth = false,
  timeUnknown = false,
  annualFrom,
}) {
  const params = new URLSearchParams({
    birth_date: birthDate,
    gender,
    calendar,
    is_leap_month: String(leapMonth),
  });
  if (timeUnknown) {
    params.set("time_unknown", "true");
  } else if (birthTime) {
    params.set("birth_time", birthTime);
  }
  if (annualFrom) params.set("annual_from", String(annualFrom));

  const res = await fetch(`${BASE_URL}/v1/saju?${params}`, {
    headers: {
      "X-RapidAPI-Key": RAPIDAPI_KEY,
      "X-RapidAPI-Host": HOST,
    },
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const { error } = await res.json();
      if (error) message = `${res.status} ${error.code}: ${error.message}`;
    } catch {
      // keep the HTTP status message
    }
    throw new Error(message);
  }
  return res.json();
}

const chart = await getSaju({ birthDate, birthTime, gender, annualFrom: 2026 });

console.log("Pillars:");
for (const [position, pillar] of Object.entries(chart.pillars)) {
  if (!pillar) {
    console.log(`  ${position.padEnd(5)} — (unknown birth time)`);
    continue;
  }
  console.log(`  ${position.padEnd(5)} ${pillar.hanja}  ${pillar.name_ko}  ${pillar.name_en}`);
}

console.log("\nDay master:", chart.day_master.hanja, chart.day_master.name_en);
console.log("Strength:  ", chart.day_master.strength.verdict_en, `(${chart.day_master.strength.verdict_ko}, ${chart.day_master.strength.percent}%)`);
console.log("Dominant:  ", chart.elements.dominant.name_en, "| missing:", chart.elements.missing.join(", ") || "none");
console.log("Luck:      ", chart.luck.direction.en, "| start age", chart.luck.start_age);

if (chart.luck?.annual?.length) {
  const first = chart.luck.annual[0];
  console.log(`Annual ${first.year}: ${first.pillar.hanja} (${first.stem_ten_god?.name_en})`);
}

console.log("\nLunar birthday:", chart.calendar.lunar_date.formatted);
console.log("Current solar term:", chart.chart_meta.current_solar_term.name_en, chart.chart_meta.current_solar_term.start_kst);
