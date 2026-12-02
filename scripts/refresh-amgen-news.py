#!/usr/bin/env python3
"""Refresh the public study dashboard from Amgen Investor Relations RSS."""

from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen
import json
import re
import xml.etree.ElementTree as ET


FEED_URL = "https://investors.amgen.com/rss/news-releases.xml"
OUTPUT = Path("news.json")
MAX_ITEMS = 6


def clean_text(value: str, limit: int = 420) -> str:
    value = re.sub(r"<[^>]*>", " ", value or "")
    value = unescape(value)
    return re.sub(r"\s+", " ", value).strip()[:limit]


def safe_amgen_url(value: str) -> bool:
    parsed = urlparse(value)
    host = (parsed.hostname or "").lower()
    return parsed.scheme == "https" and (host == "amgen.com" or host.endswith(".amgen.com"))


def display_date(value: str) -> str:
    try:
        parsed = parsedate_to_datetime(value)
        return parsed.strftime("%b %d, %Y").replace(" 0", " ")
    except (TypeError, ValueError, OverflowError):
        return clean_text(value, 32) or "Recent"


def main() -> None:
    request = Request(
        FEED_URL,
        headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36", "Accept": "application/rss+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.5", "Referer": "https://investors.amgen.com/"},
    )
    with urlopen(request, timeout=30) as response:
        payload = response.read()

    root = ET.fromstring(payload)
    items = []
    for node in root.findall("./channel/item"):
        title = clean_text(node.findtext("title", ""), 220)
        link = clean_text(node.findtext("link", ""), 500)
        if not title or not link or not safe_amgen_url(link):
            continue
        summary = clean_text(node.findtext("description", ""))
        category = clean_text(node.findtext("category", "Amgen release"), 80)
        published = display_date(node.findtext("pubDate", ""))
        items.append(
            {
                "title": title,
                "link": link,
                "publishedAt": published,
                "category": category,
                "summary": summary,
            }
        )
        if len(items) >= MAX_ITEMS:
            break

    if not items:
        raise RuntimeError("The official Amgen RSS feed returned no usable news items.")

    document = {
        "updatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "source": FEED_URL,
        "items": items,
    }
    OUTPUT.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {len(items)} official Amgen news releases to {OUTPUT}.")


if __name__ == "__main__":
    main()
