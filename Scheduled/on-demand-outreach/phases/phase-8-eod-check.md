---
description: Schedules a one-time 5pm SGT acceptance check after sending connection requests. Catches same-day acceptances and allows immediate first-message send while the prospect is still warm.
---

## PHASE 8 — SCHEDULE EOD ACCEPTANCE CHECK

After sending the Phase 7 Telegram confirmation, immediately create a one-time scheduled task to check for same-day connection acceptances at 5pm SGT.

### Before creating — check for duplicate
Read `run-state-today.md` → `### EOD check:` section. If `eod_task_id` is already set (not "none"), an EOD check was already scheduled today. **Do NOT create a second one.** Skip this step and log: "EOD check already scheduled (task_id: [id]). Skipping."

### Use create_scheduled_task with:
- `name`: `eod-acceptance-check-[date]`
- `schedule`: one-time, today at 17:00 SGT (09:00 UTC)
- `description`: `End-of-day acceptance check for on-demand outreach run [Date]`

### After creating — store task_id in checkpoint
Update `run-state-today.md` → `### EOD check:` section:
```
eod_task_id: [the task_id returned by create_scheduled_task]
eod_task_name: eod-acceptance-check-[date]
```
This prevents duplicate EOD checks if the run is resumed later the same day.

### The EOD check task should:
1. Read tracker for today's On-Demand "Connection Sent" prospects
2. Open Chrome, check each profile for acceptance (1st degree = accepted)
3. For any accepted: send the Day 3 message immediately
4. Update tracker: Stage → "B - Follow-up Day 3"
5. Send Telegram summary:
   - If acceptances found: "⏰ EOD check — [Name(s)] accepted! First messages sent."
   - If no acceptances: "⏰ EOD check — no acceptances yet from today's outreach. Daily 9am check resumes tomorrow."
