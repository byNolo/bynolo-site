"""Resolve shared screenshots without changing stored content."""
from urllib.parse import urlsplit


def identity(record):
    slug = (record.get('slug') or '').strip().casefold()
    if slug:
        return ('slug', slug)
    url = record.get('live_url') or record.get('link') or ''
    parts = urlsplit(url)
    if parts.netloc:
        return ('url', parts.netloc.casefold(), parts.path.rstrip('/'))
    return None


def share_screenshots(records, counterparts):
    """Use the latest screenshot for an exact shared slug (or URL without slugs)."""
    candidates = {}
    # Projects win undated ties consistently on both pages.
    for record in counterparts + records:
        key = identity(record)
        if key and record.get('screenshot_url'):
            current = candidates.get(key)
            score = (record.get('screenshot_captured_at') or '', 'live_url' in record)
            current_score = ((current.get('screenshot_captured_at') or ''), 'live_url' in current) if current else None
            if current_score is None or score > current_score:
                candidates[key] = record
    result = []
    for record in records:
        record = dict(record)
        source = candidates.get(identity(record))
        if source:
            for field in ('screenshot_url', 'screenshot_captured_at', 'screenshot_status', 'screenshot_error'):
                record[field] = source.get(field)
        result.append(record)
    return result
