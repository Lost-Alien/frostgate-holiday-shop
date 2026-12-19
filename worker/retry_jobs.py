"""Bounded background webhook retry worker."""

def dispatch_with_backoff(sender, payload, max_attempts=3):
    for attempt in range(1, max_attempts + 1):
        ok = sender(payload)
        if ok:
            return True
    return False
