#!/usr/bin/env bash
#
# K-Saju API — curl examples (all endpoints)
#
# Usage:
#   export RAPIDAPI_KEY="your-rapidapi-key"
#   bash examples/curl-examples.sh
#
# Get a free key (300 requests/month) at:
#   https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api
#
set -euo pipefail

HOST="k-saju-korean-four-pillars-bazi-api.p.rapidapi.com"
BASE="https://${HOST}"

if [[ -z "${RAPIDAPI_KEY:-}" ]]; then
  echo "RAPIDAPI_KEY is not set. Export your RapidAPI key first:" >&2
  echo "  export RAPIDAPI_KEY=\"your-rapidapi-key\"" >&2
  exit 1
fi

auth=(
  -H "X-RapidAPI-Key: ${RAPIDAPI_KEY}"
  -H "X-RapidAPI-Host: ${HOST}"
)

echo "=============================================================="
echo "1) GET /v1/saju — complete Four Pillars chart"
echo "=============================================================="
curl -sS --get "${BASE}/v1/saju" "${auth[@]}" \
  --data-urlencode 'birth_date=1990-05-15' \
  --data-urlencode 'birth_time=14:30' \
  --data-urlencode 'gender=male' \
  --data-urlencode 'annual_from=2026'
echo; echo

echo "=============================================================="
echo "2) GET /v1/saju — Korean lunar birth date with leap month"
echo "   2025 윤6월 1일 -> solar 2025-07-25"
echo "=============================================================="
curl -sS --get "${BASE}/v1/saju" "${auth[@]}" \
  --data-urlencode 'birth_date=2025-06-01' \
  --data-urlencode 'birth_time=23:30' \
  --data-urlencode 'gender=female' \
  --data-urlencode 'calendar=lunar' \
  --data-urlencode 'is_leap_month=true'
echo; echo

echo "=============================================================="
echo "3) GET /v1/compatibility — two-person 궁합 score"
echo "=============================================================="
curl -sS --get "${BASE}/v1/compatibility" "${auth[@]}" \
  --data-urlencode 'a_birth_date=1990-05-15' \
  --data-urlencode 'a_birth_time=14:30' \
  --data-urlencode 'a_gender=male' \
  --data-urlencode 'b_birth_date=1992-08-21' \
  --data-urlencode 'b_birth_time=09:10' \
  --data-urlencode 'b_gender=female'
echo; echo

echo "=============================================================="
echo "4) GET /v1/daily-pillar — today's 일진 + ten-god reading"
echo "=============================================================="
curl -sS --get "${BASE}/v1/daily-pillar" "${auth[@]}" \
  --data-urlencode 'date=2026-12-20' \
  --data-urlencode 'day_master=庚'
echo; echo

echo "=============================================================="
echo "5) GET /health — service status"
echo "=============================================================="
curl -sS "${BASE}/health" "${auth[@]}"
echo
