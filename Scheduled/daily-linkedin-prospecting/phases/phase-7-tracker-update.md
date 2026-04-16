---
description: Excel tracker write logic — updates Prospect Tracker sheet with all actioned prospects, sets Next Action Dates per stage, and sends the Telegram end-of-run confirmation summary. Also contains error handling rules.
---

## PHASE 7 — UPDATE TRACKER & CONFIRM

### Telegram Approval Digest Format (sent BEFORE execution)

**This is the digest Keith sees and approves before any messages are sent.** Use this format for both Monday new outreach and follow-up message approvals.

```
🎯 *Weekly Outreach Digest — [Date]*
Call days: [Day 1] + [Day 2], 2–4pm SGT

━━━━━━━━━━━━━━━━━━
#[N] — [Name] | Score: [X]/14
🏢 [Title] · [Company]
📍 [Country] | 🔗 [Xnd/rd°] | [X months in role]
🎯 FA: [priority] | ⚡ [buyer intent]
📦 Product: [Device42 only / Full ITSM]
📝 Draft:
"[the connection note or follow-up message]"
━━━━━━━━━━━━━━━━━━

[Repeat for each prospect]

Reply: APPROVE ALL / APPROVE 1,3 / EDIT [N] / SKIP [N]
⤴️ _Swipe-reply to this message._
```

**After Keith approves:** proceed to execution. **Capture `message_id`** and match Keith's reply per `_shared/telegram-rules.md`.

---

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

### Update "Prospect Tracker" sheet for each actioned prospect:
- Name, Title, Company, Country, Industry
- **Source** → "Weekly" (column 6 — MANDATORY)
- LinkedIn URL, ICP Score, Warm Signal
- **Last Touched** → today
- **Next Action Date**:
  - New connection sent → today + 3 days
  - Day 3 msg sent → today + 4 days (Day 7)
  - Day 7 msg sent → today + 7 days (Day 14)
  - Day 14 sent → today + 14 days
  - Awaiting acceptance → tomorrow
  - Meeting Booked → meeting date
- **Sequence Stage** → current stage
- **Approval Status** → Approved / Skipped / Pending
- Connection Request draft, Day 3 draft, Day 7 draft, Day 14 draft
- Notes

Save the file.

### ⚠️ Send Telegram EOD Summary (MANDATORY — see SKILL.md Step 10 for full template)

The SKILL.md Step 10 contains the authoritative EOD summary template. It MUST be sent after every run — no exceptions. If you are reading this file, go back to SKILL.md Step 10 and use that template.

---

## Error Handling
- LinkedIn not logged in → Telegram alert "⚠️ LinkedIn session expired. Please log in and re-run."
- Sales Nav search returns no results → broaden title search, notify via Telegram
- LinkedIn security check → stop immediately, alert via Telegram, save all as Pending
- Calendar check fails → use default slots (Tue/Thu 14:00–16:00 SGT)
- Telegram fails → continue execution, update tracker, log error
- Always complete tracker update regardless of other failures
