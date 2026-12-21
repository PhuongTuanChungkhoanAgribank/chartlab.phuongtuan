#!/usr/bin/env python3
import json, os, urllib.request
from datetime import datetime, timezone

URL="https://nfs.faireconomy.media/ff_calendar_thisweek.json"
KEEP={"USD","CNY","EUR","JPY"}
OUT_JSON="_site/data/economic-calendar.json"
OUT_JS="_site/data/economic-calendar-data.js"

req=urllib.request.Request(URL,headers={"User-Agent":"Mozilla/5.0 ChartLab/1.0"})
with urllib.request.urlopen(req,timeout=30) as r:
    raw=json.load(r)

events=[]
for e in raw:
    if e.get("country") not in KEEP:
        continue
    events.append({
        "title":e.get("title",""),
        "country":e.get("country",""),
        "date":e.get("date",""),
        "impact":e.get("impact",""),
        "forecast":e.get("forecast",""),
        "previous":e.get("previous",""),
        "actual":e.get("actual","")
    })

payload={
    "generated_at":datetime.now(timezone.utc).isoformat(),
    "source":"Forex Factory / Fair Economy weekly calendar feed",
    "events":events
}
os.makedirs("_site/data",exist_ok=True)
with open(OUT_JSON,"w",encoding="utf-8") as f:
    json.dump(payload,f,ensure_ascii=False,separators=(",",":"))
with open(OUT_JS,"w",encoding="utf-8") as f:
    f.write("window.CHARTLAB_ECON_CALENDAR="+json.dumps(payload,ensure_ascii=False,separators=(",",":"))+";")
print(f"Wrote {OUT_JSON} and {OUT_JS}: {len(events)} filtered events")
