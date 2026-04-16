---
description: Telegram-based input collection phase. Asks Keith which accounts to target and how many contacts per account. Collects optional context per account (e.g. recent meeting, known pain point). All input flows through Telegram so Keith can respond from his phone.
---

## PHASE 0 — COLLECT ACCOUNTS & CONTEXT VIA TELEGRAM

⚠️ **PREREQUISITE CHECK: Before running this phase, confirm that Phase 0A (follow-up check) is FULLY complete.** If any prospect replied during Phase 0A and Keith's instructions have not yet been handled, STOP — go back and finish Phase 0A Step 5b first. Do NOT send the "which accounts?" message until all reply-handling is done.

### Step 1 — Anchor baseline_update_id
Before sending anything, call `getUpdates` once to get the current highest `update_id`. Store as `baseline_update_id`.

### Step 2 — Ask for target accounts
Send Telegram:
```
🎯 On-Demand Outreach — ready to go.

Which accounts do you want to target?

Reply with account names, e.g.:
SATS, Certis, DHL Supply Chain, Astra

⤴️ _Swipe-reply to this message._
```

**Capture `message_id` → store as `expected_reply_to`.** Poll every 30 seconds (up to 10 min). Parse account names → store as `target_accounts`.

If no reply after 10 min: send "⏰ No reply — run paused." Then exit.

### Step 3 — Ask follow-up questions (MANDATORY — NEVER SKIP)

⛔ **This step is NON-NEGOTIABLE.** You MUST send this second Telegram message after receiving the account list. Do NOT jump to search. Do NOT assume defaults. Do NOT skip because "Keith already gave enough info." The account names alone are NOT sufficient to proceed.

**If resuming from context compaction:** Check `run-state-today.md` → `prospects_per_account`. If this field is missing or empty, you HAVE NOT asked yet — send this message now before doing anything else.

Send Telegram:
```
Got it — targeting:
[📌 Account 1]
[📌 Account 2]

Two quick questions:

1️⃣ How many contacts per account? (e.g. "2")

2️⃣ Any context I should use for these accounts?
e.g. recent conversation, known pain point, mutual connection.

If nothing specific, reply "research it" and I'll dig in myself.

⤴️ _Swipe-reply to this message._
```

**Capture `message_id` → store as `expected_reply_to`.** Poll every 30 seconds (up to 10 min).

If no reply after 10 min: send "⏰ No reply to follow-up questions — run paused." Then exit.

**Parsing:**
- Extract digit → `prospects_per_account` (default 2)
- "research" / "no" / "you decide" → `has_user_context = false`
- Specific narrative → `has_user_context = true`, store as `account_context[account_name]`

### Step 4 — Save to checkpoint BEFORE proceeding

**Immediately** write to `run-state-today.md`:
```
### Account collection:
- target_accounts: [list]
- prospects_per_account: [number]
- has_user_context: [true/false]
- account_context: [text or "none"]
```

⛔ **Do NOT proceed to Step 5 (Search & Score) until this checkpoint is written.** This is what prevents the follow-up questions from being lost on compaction.
