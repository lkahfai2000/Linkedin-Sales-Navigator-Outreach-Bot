---
description: Monday-only phase — asks Keith via Telegram for two preferred call days this week, stores them in the ICP Filters sheet for Tue-Fri sessions to read. Skipped on Tue-Fri.
---

## PHASE 0A — MONDAY: ASK KEITH FOR MEETING SLOTS

**Run this ONLY on Mondays, before Phase 0.**

Send this Telegram message to Chat ID 611800790:
```
📅 Good morning Keith — new prospecting week starting.

Which 2 days do you want to take discovery calls this week or next week?

Reply with 2 days, e.g.:
• "Wed 11 + Fri 13 Mar" (this week)
• "Tue 17 + Thu 19 Mar" (next week)
• Or any combo — one this week + one next week

I'll use those as the time slots in all Day 3 messages this cycle.

⤴️ _Swipe-reply to this message._
```

**Capture `message_id` from the sendMessage response → store as `expected_reply_to`.**

Poll every 60 seconds. Only accept messages where `reply_to_message.message_id == expected_reply_to`. Parse the reply to extract 2 date references. Store as `call_day_1` and `call_day_2`.

**After receiving Keith's reply, immediately write to Excel:**
- Open freshworks_prospecting_hub.xlsx → "ICP Filters" sheet
- Find "Call Day 1" row → write `call_day_1` value
- Find "Call Day 2" row → write `call_day_2` value
- Save the file
- This persists the slots for Tue–Fri sessions which run in a new context

If no reply after 30 minutes: use next available Tue and Thu at 14:00–16:00 SGT as defaults. Write to Excel.
