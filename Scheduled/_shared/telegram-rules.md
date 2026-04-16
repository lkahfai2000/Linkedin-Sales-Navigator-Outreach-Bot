---
description: Telegram reply-to-message matching protocol that prevents the daily and on-demand tasks from intercepting each other's replies. Must be followed for every Telegram message that expects a response.
---

## TELEGRAM REPLY MATCHING — CRITICAL

Both the daily and on-demand tasks share the same Telegram bot (same bot token, same chat_id). Without strict message matching, one task WILL intercept replies meant for the other task.

**Rule: Always use reply-to-message matching. No exceptions.**

### Protocol

1. When you send a Telegram message that expects a reply, capture the `message_id` from the sendMessage API response. Store it as `expected_reply_to`.
2. When polling `getUpdates` for Keith's reply, ONLY accept messages where `reply_to_message.message_id == expected_reply_to`.
3. **Ignore ALL other messages** — even if they look like valid replies. They belong to the other task or are unrelated.
4. Every outbound message that asks Keith a question MUST end with: `⤴️ _Swipe-reply to this message._`

### How to capture message_id from sendMessage

The Telegram `sendMessage` API returns a JSON response with `result.message_id`. Store this value immediately after sending.

### How to check reply-to in getUpdates

Each update has `message.reply_to_message.message_id`. Match this against your stored `expected_reply_to`.

---

## ⚠️ MANDATORY: SHORT-POLLING ONLY (timeout=0)

**ALWAYS use `timeout=0` in every `getUpdates` call.** Never use long-polling (timeout > 0).

Both tasks share the same bot token. Telegram only allows ONE long-polling connection per bot at a time. If two sessions try to long-poll, the second gets a **409 Conflict** error and polling breaks.

### getUpdates call format — ALWAYS use this:
```
GET https://api.telegram.org/bot{token}/getUpdates?offset={offset}&timeout=0
```

### Polling loop pattern:
```
loop:
  1. Call getUpdates with timeout=0
  2. Check for matching reply (reply_to_message.message_id == expected_reply_to)
  3. If found → process reply, advance offset, exit loop
  4. If not found → advance offset past any processed updates
  5. Sleep for the interval (see POLLING INTERVALS table below)
  6. If total elapsed time > timeout window → exit loop (timed out)
  7. Go to step 1
```

### If you get a 409 error anyway:
1. **Do NOT retry immediately.** Wait 3 seconds.
2. Confirm you are using `timeout=0`. If not, fix it.
3. Retry the `getUpdates` call with `timeout=0`.
4. If 409 persists after 3 retries → log the error, notify Keith via a NEW `sendMessage` (not getUpdates), and stop polling. Store the expected_reply_to in the checkpoint so the next run can check for the reply.

---

## COLLISION SCENARIOS — KNOWN FAILURE MODES

### Scenario 1: Free-text reply (no swipe)
Keith types a reply as a new message instead of swiping on the question. This message has NO `reply_to_message` field.
**Handling:** IGNORE IT from the polling task's perspective. The message doesn't match any `expected_reply_to`. If you see a message with no `reply_to_message`, do NOT treat it as a reply to your question — even if the content looks like an answer.

### Scenario 2: Both tasks send messages at the same time
Both tasks send a question within seconds of each other. Keith swipe-replies to one. The other task's polling sees the update.
**Handling:** Each task checks `reply_to_message.message_id` against its OWN `expected_reply_to`. Only the task whose message was replied to will accept the reply. The other task must continue waiting or time out.

### Scenario 3: Keith swipe-replies to the wrong message
Keith accidentally swipes on the daily task's message but his answer is intended for the on-demand task's question (or vice versa).
**Handling:** The task whose message was swiped on will accept the reply. If the content doesn't make sense for that task's question, the task should flag it to Keith: "This reply doesn't seem to match my question. Did you mean to reply to the other message?"

### Scenario 4: 409 Conflict — two sessions polling simultaneously
Two task sessions call `getUpdates` at the same time using the same bot token. Telegram returns HTTP 409 to the second caller.
**Handling:** This should not happen if both tasks use `timeout=0` (short-polling). If it does occur: wait 3 seconds, retry with `timeout=0`. Do NOT switch to long-polling as a workaround. See the "MANDATORY: SHORT-POLLING ONLY" section above for the full recovery procedure.

### Scenario 5: getUpdates offset not advanced
If a task polls `getUpdates` but doesn't advance the `offset`, the same updates will be returned on the next poll by EITHER task.
**Handling:** After processing updates, always advance the offset: `offset = update_id + 1`. This ensures processed updates are not re-delivered.

---

## POLLING INTERVALS — Rationale

All polling uses **short-polling (timeout=0)**. The "Interval" is how long to `sleep` between each `getUpdates` call. The "Max wait" is the total time before giving up.

| Context | Sleep between polls | Max wait | Why |
|---|---|---|---|
| Reply handling (prospect replied) | 30 sec | 60 min | Keith may be in meetings — wait a full hour |
| Accounts question (on-demand) | 30 sec | 60 min | Keith may need to think about which accounts |
| Shortlist/draft approval | 30 sec | 60 min | Keith reviews prospect cards |
| Call day slots (Monday) | 60 sec | 60 min | Keith may check calendar first |

When choosing polling parameters for a new Telegram interaction, use the closest match from this table.

⚠️ **Reminder: every `getUpdates` call MUST use `timeout=0`.** The sleep interval is handled by your code, NOT by Telegram's long-poll timeout parameter.

---

## STRICT POLLING RULES

When polling for Keith's reply:

```
DO:
✅ ALWAYS use timeout=0 in getUpdates (short-polling only)
✅ Check reply_to_message.message_id == your expected_reply_to
✅ Ignore messages where reply_to_message is missing
✅ Ignore messages where reply_to_message.message_id != your expected_reply_to
✅ Advance the getUpdates offset after processing
✅ Sleep between polls (see intervals table) — NOT via Telegram timeout param
✅ Time out after the max wait window

DO NOT:
❌ NEVER use timeout > 0 in getUpdates (causes 409 conflict)
❌ Accept any message that "looks like" a reply based on content alone
❌ Accept messages without reply_to_message even if timing seems right
❌ Accept messages replying to a different message_id
❌ Send additional Telegram messages while waiting for a reply
```

---

## INCIDENT LOG

[2026-03-16] COLLISION: Daily task intercepted Keith's "No new outreach for today" reply. This was Keith's swipe-reply to the on-demand task's "which accounts?" message. The daily task's polling likely matched on content or timing instead of strict reply_to_message matching. Root cause: insufficient enforcement of reply-to matching in the daily task's follow-up sequence. Fix: both tasks must ONLY accept replies where reply_to_message.message_id matches their own outbound message_id.

[2026-03-17] 409 CONFLICT: On-demand task got HTTP 409 when calling getUpdates during approval polling (message_id: 94). Root cause: task was using long-polling (timeout > 0), conflicting with another active bot session. Fix: enforced `timeout=0` (short-polling) as mandatory for ALL getUpdates calls. Added explicit polling loop pattern and 409 recovery procedure.

---
*Last updated: 2026-03-17*
