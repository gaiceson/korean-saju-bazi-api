#!/usr/bin/env node
//
// K-Saju API — two-person Saju compatibility (궁합)
//
// Requirements: Node.js 18+ (global fetch), no dependencies.
// Usage:
//   export RAPIDAPI_KEY="your-rapidapi-key"
//   node examples/compatibility.mjs
//
// Free key (300 requests/month): https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api

const HOST = "k-saju-korean-four-pillars-bazi-api.p.rapidapi.com";
const BASE_URL = `https://${HOST}`;

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
if (!RAPIDAPI_KEY) {
  console.error("Missing RAPIDAPI_KEY. Export it first: export RAPIDAPI_KEY=\"your-rapidapi-key\"");
  process.exit(1);
}

/**
 * Fetch a Korean 궁합 compatibility score for two people.
 * @param {object} a  { birthDate, birthTime, gender, calendar?, leapMonth? }
 * @param {object} b  { birthDate, birthTime, gender, calendar?, leapMonth? }
 */
export async function getCompatibility(a, b) {
  const params = new URLSearchParams({
    a_birth_date: a.birthDate,
    a_birth_time: a.birthTime,
    a_gender: a.gender,
    a_calendar: a.calendar ?? "solar",
    a_is_leap_month: String(a.leapMonth ?? false),
    b_birth_date: b.birthDate,
    b_birth_time: b.birthTime,
    b_gender: b.gender,
    b_calendar: b.calendar ?? "solar",
    b_is_leap_month: String(b.leapMonth ?? false),
  });

  const res = await fetch(`${BASE_URL}/v1/compatibility?${params}`, {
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

const match = await getCompatibility(
  { birthDate: "1990-05-15", birthTime: "14:30", gender: "male" },
  { birthDate: "1992-08-21", birthTime: "09:10", gender: "female" }
);

const c = match.compatibility;

console.log(`Person A: ${match.person_a.birth_pillars.year} ${match.person_a.birth_pillars.month} ${match.person_a.birth_pillars.day} ${match.person_a.birth_pillars.hour} (day master ${match.person_a.day_master.hanja})`);
console.log(`Person B: ${match.person_b.birth_pillars.year} ${match.person_b.birth_pillars.month} ${match.person_b.birth_pillars.day} ${match.person_b.birth_pillars.hour} (day master ${match.person_b.day_master.hanja})`);
console.log(`\nScore:  ${c.score}/100`);
console.log(`Rating: ${c.rating.en} (${c.rating.ko})`);

console.log("\nBreakdown:");
for (const [key, value] of Object.entries(c.breakdown)) {
  console.log(`  ${key.padEnd(24)} ${value >= 0 ? "+" : ""}${value}`);
}

console.log("\nTags:");
for (const tag of c.tags) {
  console.log(`  - ${tag.en}`);
}
