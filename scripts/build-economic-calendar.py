#!/usr/bin/env python3
"""Preserve snapshots across weekly rollovers; never infer actuals from forecasts."""
import json
import os
import re
import urllib.request
from datetime import datetime, timezone, timedelta
from html import unescape
from pathlib import Path
from urllib.parse import urljoin
from zoneinfo import ZoneInfo

URL = "https://nfs.faireconomy.media/ff_calendar_thisweek.json"
BEA = "https://www.bea.gov/data/income-saving/personal-income"
KEEP = {"USD", "CNY", "EUR", "JPY"}
ARCHIVE = Path(os.environ.get("CALENDAR_ARCHIVE_PATH", ".calendar-history/economic-calendar-archive.json"))
SEED = Path("data/economic-calendar-seed.json")
OUT = Path("_site/data")
MIN_REFRESH = timedelta(hours=1)
FIELDS = ("title", "country", "date", "impact", "forecast", "previous", "actual",
          "actual_source", "actual_url", "reference_period")


def utc(value):
    d = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if d.tzinfo is None:
        raise ValueError("calendar timestamps must have a timezone")
    return d.astimezone(timezone.utc)


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 ChartLab/2.0 (economic calendar)", "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=25) as response:
        return response.read().decode("utf-8")


def normalize(e):
    if not isinstance(e, dict) or e.get("country") not in KEEP or not e.get("title"):
        return None
    try:
        when = utc(e.get("date", ""))
    except (ValueError, TypeError, AttributeError):
        return None
    out = {k: str(e.get(k) if e.get(k) is not None else "").strip() for k in FIELDS}
    out["date"] = when.isoformat()
    if out["actual"] in ("—", "-", "N/A", "n/a"):
        out["actual"] = ""
    return out


def merge(events, incoming):
    for item in incoming:
        e = normalize(item)
        if not e:
            continue
        k = (e["country"], e["title"].casefold(), e["date"])
        old = events.get(k, {})
        # A source's missing fields must not erase a historical result/forecast.
        # Preserve a sourced actual as a unit with its provenance.
        if old.get("actual") and not e["actual"]:
            for field in ("actual", "actual_source", "actual_url", "reference_period"):
                e[field] = old.get(field, "")
        # Prefer explicitly verified BEA results to unsourced feed readings.
        elif old.get("actual_source") == "BEA" and e.get("actual_source") != "BEA":
            for field in ("actual", "actual_source", "actual_url", "reference_period"):
                e[field] = old.get(field, "")
        events[k] = {**old, **{field: val for field, val in e.items() if val != ""}}


def plain_html(raw):
    raw = re.sub(r"<(?:script|style)\b[^>]*>.*?</(?:script|style)>", " ", raw, flags=re.I | re.S)
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", " ", raw)))


def latest_bea(now):
    """Read the official release, using its own timestamp and exact published values.
    If the release format is unrecognized, return nothing rather than guess."""
    page = get(BEA)
    paths = re.findall(r'href=["\']([^"\']*/news/\d{4}/personal-income-and-outlays-[a-z]+-\d{4})["\']', page, re.I)
    if not paths:
        return []
    url = urljoin(BEA, paths[0])
    if not url.startswith("https://www.bea.gov/") and not url.startswith("https://bea.gov/"):
        return []
    content = plain_html(get(url))
    release = re.search(r"(?:EMBARGOED UNTIL RELEASE AT|FOR RELEASE AT)\s+8:30\s*a\.m\.\s*E[SD]T,?\s+(?:[A-Za-z]+,?\s+)?([A-Za-z]+\s+\d{1,2},\s+\d{4})", content, re.I)
    ref = re.search(r"personal-income-and-outlays-([a-z]+)-(\d{4})$", url)
    if not release or not ref:
        return []
    date = datetime.strptime(release.group(1), "%B %d, %Y").replace(hour=8, minute=30, tzinfo=ZoneInfo("America/New_York"))
    if date > now:
        return []
    period = datetime.strptime(ref.group(1)+" "+ref.group(2), "%B %Y").strftime("%Y-%m")
    # Match only the two explicit inflation comparison sentences and their core counterparts.
    patterns = {
        "m/m": r"From the preceding month,?\s+the PCE price index for [A-Za-z]+\s+(increased|decreased|was unchanged)(?:\s+([\d.]+)\s+percent)?\s*\.\s*Excluding food and energy,?\s+the PCE price index\s+(increased|decreased|was unchanged)(?:\s+([\d.]+)\s+percent)?",
        "y/y": r"From the same month one year ago,?\s+the PCE price index for [A-Za-z]+\s+(increased|decreased|was unchanged)(?:\s+([\d.]+)\s+percent)?\s*\.\s*Excluding food and energy,?\s+the PCE price index\s+(increased|decreased|was unchanged)(?:\s+([\d.]+)\s+percent)?",
    }
    def pct(direction, value):
        if direction.lower() == "was unchanged":
            return "0.0%"
        if not value:
            raise ValueError("missing BEA number")
        return ("-" if direction.lower() == "decreased" else "") + value + "%"
    result = []
    for unit, pattern in patterns.items():
        m = re.search(pattern, content, re.I)
        if not m:
            continue
        for title, value in (("PCE Price Index", pct(*m.group(1, 2))), ("Core PCE Price Index", pct(*m.group(3, 4)))):
            result.append({"title": title+" "+unit, "country": "USD", "date": date.isoformat(),
                           "impact": "High", "actual": value, "actual_source": "BEA",
                           "actual_url": url, "reference_period": period})
    return result


def main():
    now = datetime.now(timezone.utc)
    # A corrupt archive must fail rather than overwrite the only historical copy.
    state = json.loads(ARCHIVE.read_text(encoding="utf-8")) if ARCHIVE.exists() else {}
    events = {}
    merge(events, state.get("events", []))
    merge(events, json.loads(SEED.read_text(encoding="utf-8")))
    last_attempt = state.get("last_attempt_at")
    due = not last_attempt or now - utc(last_attempt) >= MIN_REFRESH
    if due:
        state["last_attempt_at"] = now.isoformat()
        try:
            raw = json.loads(get(URL))
            if not isinstance(raw, list) or not any(normalize(e) for e in raw):
                raise ValueError("calendar feed returned no valid events")
            incoming = []
            for e in raw:
                n = normalize(e)
                if n:
                    if n["actual"]:
                        n["actual_source"] = "Forex Factory / Fair Economy"
                        n["actual_url"] = "https://www.forexfactory.com/calendar"
                    incoming.append(n)
            merge(events, incoming)
            state["last_fetch_at"] = now.isoformat()
            state.pop("feed_error", None)
        except Exception as e:
            state["feed_error"] = str(e)
            print("Calendar feed unavailable; preserve history:", e)
        try:
            official = latest_bea(now)
            merge(events, official)
            if official:
                state["bea_checked_at"] = now.isoformat()
        except Exception as e:
            print("BEA update unavailable; preserve verified actuals:", e)
    state["events"] = sorted(events.values(), key=lambda e: (e["date"], e["country"], e["title"]))
    state["source"] = "Forex Factory / Fair Economy; BEA; BLS; ECB"
    state["generated_at"] = state.get("last_fetch_at")
    state["archive_start"] = min((e["date"] for e in state["events"]), default=None)
    ARCHIVE.parent.mkdir(parents=True, exist_ok=True)
    tmp = ARCHIVE.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False, separators=(",", ":"))+"\n", encoding="utf-8")
    tmp.replace(ARCHIVE)
    OUT.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(state, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    (OUT/"economic-calendar.json").write_text(payload, encoding="utf-8")
    (OUT/"economic-calendar-data.js").write_text("window.CHARTLAB_ECON_CALENDAR="+payload+";\n", encoding="utf-8")
    print(f"Calendar archive: {len(state['events'])} events, last fetch {state.get('last_fetch_at')}")


if __name__ == "__main__":
    main()
