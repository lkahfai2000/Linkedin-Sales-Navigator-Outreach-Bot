---
description: Excel tracker write logic for on-demand outreach. Handles both new prospect rows and re-approach row updates. Includes row insertion safety, source column enforcement (On-Demand), duplicate detection, and Telegram confirmation summary.
---

## PHASE 7 — UPDATE TRACKER & CONFIRM

### ⚠️ DATA CONSISTENCY RULES — MANDATORY FOR EVERY TRACKER WRITE

These rules apply to EVERY tracker update. Violating them introduces data inconsistency.

**1. Sequence Stage — ALWAYS use prefixed format:**
- `A - Connection Sent` (connection request sent, awaiting acceptance)
- `A - No Response` (accepted but no engagement after follow-ups)
- `B - Day 3 Sent`
- `C - Day 7 Sent`
- `D - Day 14 Sent`
- `E - Replied` (prospect replied — awaiting Keith's decision)
- `F - Objection Reply Sent` (Keith replied to an objection)
- `G - Meeting Booked`
- `X - Dropped`
- `Z - Cycle Complete`
Never write unprefixed stages like "No Response", "Day 3 Sent", "Meeting Booked".

**2. Connection Request column — ALWAYS write the actual message text sent:**
- This column stores the connection note text, NOT the date it was sent.
- Never put a date in this column. Dates go in Last Touched.
- If the message was sent but text is unavailable, write: `[DATE ONLY: YYYY-MM-DD] — message text needed`

**3. ICP Score — ALWAYS format as X/10:**
- Write `7/10`, `8/10`, `9/10` — never just `7`, `8`, `9`.

**4. Approval Status — ALWAYS title case:**
- Write `Approved`, `Pending`, `Skipped` — never `APPROVED`, `approved`.

**5. Warm Signal — NEVER leave blank for new prospects:**
- Must include at least: degree connection, tenure/recency, and account target type.

**6. LinkedIn URL — NEVER leave blank:**
- Use Sales Nav profile URL or search URL as fallback.

**7. Next Action Date — ALWAYS set for active prospects:**
- Every prospect not in X - Dropped or Z - Cycle Complete must have a Next Action Date.

---

### Write to "Prospect Tracker" sheet:

**⚠️ ROW INSERTION — CRITICAL: always find the last populated row first.**

```python
# Find next empty row
next_row = ws.max_row + 1
# Verify — walk backwards to find actual last data row
for r in range(ws.max_row, 2, -1):
    if ws.cell(row=r, column=1).value:
        next_row = r + 1
        break
```

**For each NEW prospect, add a row:**
- Name, Title, Company, Country, Industry (from Sales Nav)
- **Source** → "On-Demand" (column 6 — MANDATORY. Never leave blank, never write "Weekly".)
- LinkedIn URL (Sales Nav profile URL)
- ICP Score, Warm Signal
- Last Touched → today, Next Action Date → today + 3 days
- Sequence Stage → "A - Connection Sent" (or "B - Follow-up Day 3" if 1st degree)
- Approval Status → "Approved"
- Connection Request → approved note
- Follow-up Day 3 → approved first message
- Notes → "On-Demand | [Account] | Triggered [date]"

**For RE-APPROACH prospects, update the EXISTING row:**
- Find by Name + Company or LinkedIn URL
- Reset Sequence Stage, Last Touched, Next Action Date
- New Connection Request + Follow-up Day 3 (re-approach variants)
- Notes → append " | Re-approach [date]"
- Do NOT create a new row.

**Duplicate check:** Read back sheet, confirm no duplicate Name+Company. If found, keep latest Last Touched.

Save.

### Telegram confirmation:
```
✅ *On-Demand Outreach — Done*
📅 [Date]

🔗 Connection requests sent: [X]
💬 Direct messages sent (1st degree): [X]
🏢 Accounts covered: [list]
📅 Call slots embedded: [call_day_1] + [call_day_2], 2–4pm SGT

📋 Tracker updated — [X] new rows added
⏰ Same-day acceptance check scheduled for 5pm SGT today.
🤖 Follow-up check also runs daily (Mon–Fri, 9am SGT).
```
