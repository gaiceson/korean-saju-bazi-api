#!/usr/bin/env python3
"""K-Saju API — daily pillar (일진) + optional day-master ten-god reading.

Requirements: Python 3.8+, requests (pip install requests)
Usage:
    export RAPIDAPI_KEY="your-rapidapi-key"
    python examples/daily_pillar.py [date] [day_master]
    python examples/daily_pillar.py 2026-12-20 庚

Free key (300 requests/month): https://rapidapi.com/ohtoson/api/k-saju-korean-four-pillars-bazi-api
"""

import os
import sys

import requests

HOST = "k-saju-korean-four-pillars-bazi-api.p.rapidapi.com"


def get_daily_pillar(date: str | None = None, day_master: str | None = None) -> dict:
    """Call GET /v1/daily-pillar with the RapidAPI key from the environment."""
    api_key = os.environ["RAPIDAPI_KEY"]
    params: dict[str, str] = {}
    if date:
        params["date"] = date
    if day_master:
        params["day_master"] = day_master

    resp = requests.get(
        f"https://{HOST}/v1/daily-pillar",
        headers={
            "X-RapidAPI-Key": api_key,
            "X-RapidAPI-Host": HOST,
        },
        params=params,
        timeout=15,
    )
    if not resp.ok:
        try:
            err = resp.json().get("error", {})
        except ValueError:
            err = {}
        raise RuntimeError(
            f"{resp.status_code} {err.get('code', 'HTTP_ERROR')}: {err.get('message', resp.text)}"
        )
    return resp.json()


def main() -> None:
    if not os.environ.get("RAPIDAPI_KEY"):
        print(
            'Missing RAPIDAPI_KEY. Export it first: export RAPIDAPI_KEY="your-rapidapi-key"',
            file=sys.stderr,
        )
        sys.exit(1)

    date = sys.argv[1] if len(sys.argv) > 1 else "2026-12-20"
    day_master = sys.argv[2] if len(sys.argv) > 2 else "庚"

    data = get_daily_pillar(date=date, day_master=day_master)
    pillar = data["daily_pillar"]

    print(f"Date:   {data['date']} ({data['day_of_week']['en']} / {data['day_of_week']['ko']})")
    print(f"Lunar:  {data['lunar_date']['formatted']}")
    print(f"오늘의 일진: {pillar['hanja']} — {pillar['name_ko']} ({pillar['name_en']})")
    print(f"  stem:   {pillar['stem']['hanja']} {pillar['stem']['name_ko']} ({pillar['stem']['name_en']})")
    print(
        f"  branch: {pillar['branch']['hanja']} {pillar['branch']['name_ko']} "
        f"({pillar['branch']['name_en']}, {pillar['branch']['animal_en']} / {pillar['branch']['animal_ko']})"
    )

    rel = data.get("day_master_relation")
    if rel:
        print(f"\nDay master relation ({rel['stem_ten_god']['name_en']} / {rel['branch_ten_god']['name_en']}):")
        print(f"  stem ten-god:   {rel['stem_ten_god']['name_ko']} ({rel['stem_ten_god']['name_en']}, {rel['stem_ten_god']['hanja']})")
        print(f"  branch ten-god: {rel['branch_ten_god']['name_ko']} ({rel['branch_ten_god']['name_en']}, {rel['branch_ten_god']['hanja']})")
        print(f"  12 stage:       {rel['twelve_stage']['name_ko']} ({rel['twelve_stage']['name_en']}, {rel['twelve_stage']['hanja']})")
        if rel.get("summary_en"):
            print(f"\n{rel['summary_en']}")


if __name__ == "__main__":
    main()
