---
description: End-to-end meeting booking flow — from prospect confirmation through email collection, calendar slot verification, Google Calendar event creation, LinkedIn confirmation, and tracker update. Triggered when any prospect confirms a call.
---

## MEETING BOOKING — when a prospect confirms a call

Trigger: a prospect replies to any message saying yes to a meeting, confirming a time slot, or sharing their email.

### Step 0 — Timing negotiation (if no confirmed slot yet):

**If the prospect replied with a date range but no specific time** (e.g. "next week works", "free Tuesday or Wednesday"):
1. Use `gcal_list_events` or `gcal_find_my_free_time` to check Keith's calendar for the dates in the prospect's range.
2. Find the **nearest free date** in their range with a 2–4pm slot (in prospect's local timezone — JKT for Indonesia, SGT for Singapore).
3. Reply on LinkedIn: "How about [Day], [time] [SGT/JKT]? Drop me your email and I'll send an invite. Keith"
4. Wait for their confirmation before proceeding to Step 1.

**If the prospect gave a specific date + time** (e.g. "Thursday 2pm"):
1. Check Keith's calendar for that exact slot.
2. If free → reply: "Perfect, [day] [time] it is. Drop me your email and I'll send a calendar invite. Keith"
3. If NOT free → suggest nearest alternative: "Thursday 2pm is taken — how about [alternative]? Keith"
4. Proceed to Step 1 once confirmed.

### Step 1 — Get the prospect's email:
- Do NOT scrape or assume email from Sales Nav, LinkedIn, or any other source. Only use an email the prospect has explicitly shared in their reply.
- If the prospect confirmed the meeting but didn't share their email → send one follow-up LinkedIn message: "Drop me your email and I'll send a calendar invite through."
- Wait for their reply with the email before proceeding to Step 2.

### Step 2 — Confirm the agreed time slot:
- Identify which slot they confirmed (or the first available slot from call day config if they said "any time works")
- Verify the slot is still free on Google Calendar before booking

### Step 3 — Create Google Calendar event:
Use gcal_create_event with:
- summary: "Intro Call — Keith (Freshworks) x [Prospect First Name] ([Company])"
- start: confirmed slot (e.g. 14:00 SGT = 06:00 UTC)
- end: start + 20 minutes
- timeZone: "Asia/Singapore"
- location: [Zoom Meeting Link from credentials.md]
- description: "Quick intro call with [Name], [Title] at [Company].\n\nZoom: [Zoom Meeting Link]\n\nAgenda: 20-min chat to swap notes on IT service management."
- attendees: [{ email: "keith.liew@freshworks.com", organizer: true }, { email: "[prospect email]" }]
- sendUpdates: "all" (prospect receives calendar invite via email; Keith receives it on his work email)

### Step 4 — Confirm on LinkedIn:
Send a short LinkedIn message: "Done — calendar invite sent to [email] from keith.liew@freshworks.com. Looking forward to it. Keith"

### Step 5 — Update tracker:
- Sequence Stage → "Meeting Booked"
- Next Action Date → meeting date
- Notes → "[Prospect email] | Zoom booked [date time SGT]"
