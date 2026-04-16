---
description: Run-state checkpoint system for same-day task resumption. Both tasks read this module at the start of every run. If a checkpoint file exists for today, the agent skips completed steps and resumes from where the last run left off. Saves time and avoids duplicate Telegram messages and LinkedIn navigation.
---

## RUN-STATE CHECKPOINT SYSTEM

### Purpose

When Keith re-runs a task the same day, the agent should NOT start from scratch. It should read what was already done today and pick up where it left off. This avoids:
- Duplicate Telegram messages (re-sending follow-up updates Keith already saw)
- Redundant LinkedIn navigation (re-checking prospects that were already checked)
- Re-asking questions Keith already answered (accounts, call days, approvals)
- Wasted time repeating completed work

### Checkpoint file location

Each task maintains a checkpoint file:
- On-demand: `on-demand-outreach/run-state-today.md`
- Daily: `daily-linkedin-prospecting/run-state-today.md`

### Checkpoint file format

```markdown
# Run State — [YYYY-MM-DD]

## Last completed step: [step number]
## Run status: [IN-PROGRESS / COMPLETED / INTERRUPTED]

### Completed steps:
- STEP 1: Machine guard ✓
- STEP 2: Chrome check ✓
- STEP 3: Follow-up check ✓ [summary: 2 accepted, 1 replied — reply handled]
- STEP 4: Accounts collected ✓ [accounts: SATS, Certis]
- STEP 5: Search & score ✓ [4 prospects found]
- STEP 6: Shortlist approved ✓ [approved: all 4]
- ...

### Stored data (from earlier steps — do NOT re-ask Keith):
- target_accounts: SATS, Certis
- prospects_per_account: 2
- account_context: {"SATS": "recent meeting with VP Infra", "Certis": "research it"}
- call_day_1: Wed 18 Mar
- call_day_2: Fri 20 Mar
- approved_prospects: [Name1, Name2, Name3, Name4]
- messages_sent_to: [Name1, Name2]

### EOD check:
- eod_task_id: [task_id returned by create_scheduled_task, or "none"]
- eod_task_name: eod-acceptance-check-2026-03-16

### Reply handling done today:
- Saleem: Keith said "draft a reply" → Template G sent → approved → sent on LinkedIn
```

### How to use — READ THIS AT EVERY RUN START

**At the START of every run (before Step 1), do this:**

```bash
cat /sessions/*/mnt/Scheduled/[task-folder]/run-state-today.md 2>/dev/null
```

**If the file exists AND the date header matches today:**
→ This is a RESUME. Read the file carefully.
→ Skip all steps marked with ✓.
→ Resume from the first incomplete step.
→ Use the "Stored data" section instead of re-asking Keith.
→ Send a brief Telegram: "🔄 Resuming from Step [X]. Previous progress preserved."

**If the file does not exist OR the date is yesterday/older:**
→ This is a FRESH run. Delete the old file (if any) and start from Step 1.
→ Create a new `run-state-today.md` with today's date.

### How to write checkpoints

**After completing each major step**, update the checkpoint file:

1. Add the step to "Completed steps" with a ✓ and brief summary.
2. Store any data Keith provided (accounts, approvals, call days) in "Stored data" so you don't re-ask.
3. Update "Last completed step" number.

Use the Bash tool to write/update:
```bash
cat > /sessions/*/mnt/Scheduled/[task-folder]/run-state-today.md << 'CHECKPOINT'
# Run State — 2026-03-16
## Last completed step: 3
## Run status: IN-PROGRESS
...
CHECKPOINT
```

**After the FINAL step (effectiveness logging), set Run status to COMPLETED.**

### Resume behaviour by step — ON-DEMAND TASK

| Step | Name | On resume, skip if... | Stored data to use |
|---|---|---|---|
| 1 | Machine guard | Always re-run (fast) | — |
| 2 | Chrome check | Always re-run (fast) | — |
| 3 | Follow-up check | ✓ and no new time passed | Reply handling results |
| 4 | Collect accounts | ✓ accounts collected today | `target_accounts`, `prospects_per_account`, `account_context` |
| 5 | Search & score | ✓ search done for these accounts | Prospect list |
| 6 | Shortlist approval | ✓ Keith approved | `approved_prospects` |
| 7 | Call day slots | ✓ call days set | `call_day_1`, `call_day_2` |
| 8 | Draft & approve | ✓ messages approved | Approved message drafts |
| 9 | Execute on LinkedIn | ✓ all messages sent | `messages_sent_to` list |
| 10 | Update tracker | ✓ tracker updated | — |
| 11 | EOD check | ✓ already scheduled (check `eod_task_id`) | `eod_task_id`, `eod_task_name` |
| 12 | Log effectiveness | ✓ already logged | — |
| 13 | Meeting booking | Only if NEW meeting signal since last run | — |

**Special case — Step 3 (follow-up check):**
If Step 3 was completed but Keith's reply handling was interrupted (e.g. timeout), the checkpoint will note this. On resume, re-run Step 3 BUT only for the unresolved replies — don't re-check prospects that were already handled.

### Resume behaviour by step — DAILY TASK

| Step | Name | On resume, skip if... | Stored data to use |
|---|---|---|---|
| 1 | Machine guard | Always re-run (fast) | — |
| 2 | Chrome check | Always re-run (fast) | — |
| 3 | Determine run type | Always re-run (fast) | — |
| 4 | Call days (Mon only) | ✓ call days set | `call_day_1`, `call_day_2` |
| 5 | Read config (Mon only) | ✓ config loaded | ICP filters, focused accounts |
| 6 | Search & score (Mon only) | ✓ search done | Prospect list |
| 7 | Draft & approve (Mon only) | ✓ messages approved | Approved message drafts |
| 8 | Follow-up check (every weekday) | ✓ and no new time passed | Reply handling results |
| 9 | Execute on LinkedIn (Mon only) | ✓ all messages sent | `messages_sent_to` list |
| 10 | Update tracker + EOD summary | ✓ tracker updated AND summary sent | — |
| 11 | Log effectiveness | ✓ already logged | — |
| 12 | EOD acceptance check (Mon only) | ✓ already scheduled (check `eod_task_id`) | `eod_task_id`, `eod_task_name` |
| 13 | Meeting booking | Only if NEW meeting signal since last run | — |

**Special case — Step 8 (daily follow-up check):**
If Step 8 was completed but Keith's reply handling was interrupted (e.g. timeout), the checkpoint will note this. On resume, re-run Step 8 BUT only for the unresolved replies — don't re-check prospects that were already handled.

### Morning catch-up rule (daily task only)

Step 0e runs every weekday before the machine guard. It checks whether yesterday's EOD acceptance check actually ran. If it didn't (laptop was off, task timed out, etc.), Step 0e does a quick LinkedIn acceptance + reply scan and sends a **clearly labelled catch-up** message:

```
⏰ *Catch-up: Yesterday's EOD ([yesterday's date])*
```

This is NOT today's EOD. It just fills in the gap so Keith has visibility on overnight acceptances/replies before the normal daily flow starts. Day 3 messages are NOT sent during catch-up — the normal Step 8 follow-up sequence handles those.

### Important rules

- **Steps 1 and 2 always re-run** — they're fast and verify the environment is still valid.
- **Step 0e (morning catch-up) always runs** — it's a quick check and handles the missed-EOD scenario.
- **Never re-ask Keith a question he already answered today.** Use stored data.
- **Never re-send a Telegram summary Keith already received today.** If the follow-up update was already sent, skip it.
- **If a run was COMPLETED today and Keith re-triggers, treat it as a new session** — send a fresh Telegram asking if Keith wants to do another round of outreach. Don't re-run follow-ups that were already done.
