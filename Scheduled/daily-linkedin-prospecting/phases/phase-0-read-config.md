---
description: Reads live ICP filter configuration and Focused Accounts list from the Excel hub file. Populates search parameters, call day slots, and the mandatory Focused Account gate list. Monday only for full config; Tue-Fri reads call days and tracker only.
---

## PHASE 0 — READ LIVE CONFIG

Read freshworks_prospecting_hub.xlsx:
- "ICP Filters" sheet → Min Employees, Industries, Target Titles, Keywords, Daily Volume, Cadence, Exclusion window, Focused Accounts Priority flag
- "ICP Filters" → WEEKLY APPOINTMENT SLOTS section → Read "Call Day 1" and "Call Day 2" row values (written by `phase-0a-meeting-slots.md` on Mondays). If filled → use those. If empty → use defaults (Tue/Thu, 14:00–16:00 SGT, max 5 calls)
- "Focused Accounts" sheet → extract all Active accounts into a mandatory gate list (stored as `focused_account_names`)

⚠️ **FOCUSED ACCOUNT GATE — MANDATORY**: Any prospect whose company does NOT appear in this list must be dropped immediately and never scored, drafted, or contacted. This is a hard exclusion. The 300 Focused Accounts represent the only companies authorised for outreach.

- "Prospect Tracker" sheet → find all prospects due for follow-up today based on Next Action Date
