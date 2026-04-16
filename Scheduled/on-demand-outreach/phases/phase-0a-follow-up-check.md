---
description: Pre-outreach follow-up check for existing On-Demand prospects. Runs FIRST every time the task triggers — before any new outreach. Checks acceptance status, replies, and due follow-up messages for all On-Demand prospects in the tracker. When a prospect replies, Keith decides what it means — the agent NEVER classifies or closes a reply on its own.
---

## PHASE 0A — FOLLOW-UP CHECK ON ON-DEMAND PROSPECTS ONLY

**This runs FIRST every time the task is triggered — before any new outreach.**

### ⛔ REPLY OWNERSHIP RULE — READ THIS FIRST

**You do NOT decide what a prospect's reply means. Keith does.**

When you detect that a prospect has replied:
- Do NOT classify it as positive, negative, or anything else.
- Do NOT update the tracker stage (no "Replied Negative", no "Objection - Price", no "X - Completed").
- Do NOT close the loop or end the sequence.
- Do NOT take any action on the reply.

You ONLY do three things with a reply:
1. **Copy the exact reply text.**
2. **Show it to Keith via Telegram.**
3. **Wait for Keith to tell you what to do.**

---

### Step 1 — Read On-Demand prospects from tracker

Open freshworks_prospecting_hub.xlsx → "Prospect Tracker" sheet.

Collect ALL active On-Demand rows (Source = "On-Demand") that are NOT in a permanently terminal stage ("Appointment Set", "X - Closed"). Group them:

- **Connection Sent** — check for acceptance
- **Day 3 Sent / Day 7 Sent / Day 14 Sent** — check for replies AND check if next follow-up is due
- **Any stage with "Replied" or "Objection"** — check for new replies (prospect may have replied again)
- **F - Re-engage Sent** — check for reply; if no reply after 14 days, mark X - Closed
- **Cycle Complete** — check if eligible for re-engage (silent after objection reply, 7+ days cooling off)

If no active On-Demand rows → skip to Step 6 (new outreach).

**⚠️ PROCESSING ORDER — OLDEST FIRST:** Sort all active prospects by Last Touched (ascending) before processing. This prevents newer prospects from consuming the context window before older, overdue ones get checked.

---

### Step 2 — Check LinkedIn for acceptance and replies

Open Chrome. For each active On-Demand prospect **(oldest first by Last Touched)**:

**"Connection Sent" prospects — per-profile acceptance check:**
1. Navigate to their LinkedIn profile URL from the tracker.
2. Wait 3 seconds for page load.
3. Check connection degree on their profile:
   - **"1st" badge or "Message" as primary CTA** → **ACCEPTED** ✅ → add to `accepted_list`
   - **"2nd"/"3rd" badge or "Connect" as primary CTA** → Still pending → skip.

**"Day 3 Sent" / "Day 7 Sent" / "Day 14 Sent" / "Objection" / "Replied" / "Replied - Scheduling" prospects:**
1. Navigate to LinkedIn messaging thread with this prospect.
2. Check if they sent any new message since your last message.
3. If they replied:
   - **Copy their EXACT reply text** word for word. Store as `reply_text`.
   - **CLASSIFY AS TIMING OR NON-TIMING (applies at ANY stage — Day 3, Day 7, Day 14, Objection, any):**
     - **TIMING REPLY** = the prospect mentions dates, times, availability, scheduling, or counter-proposes a different time. This includes:
       - Agreeing to meet: "sure, when?", "sounds good", "let's do it"
       - Proposing a date: "how about next Thursday?", "free Tuesday"
       - Counter-proposing: "that time doesn't work, how about Friday?", "can we do morning instead?"
       - Deferring but not refusing: "not this week, maybe next?", "after the holidays?", "sometime in April", "let me check my calendar"
       → Add to `timing_reply_list`. **The prospect is agreeing to meet. All selling stops. Move to booking mode immediately.**
     - **ALL OTHER REPLIES** = anything else (questions, pushback, "not interested", "what's this about", "we already use X", etc.) → Add to `replied_list` with: name, company, stage, reply_text. **⛔ Do NOT classify these. Keith decides.**
4. If no reply AND (Next Action Date ≤ today OR Next Action Date is EMPTY):
   - Add to `due_followup_list` (for Day 7 / Day 14 / completion).
   - **⚠️ EMPTY Next Action Date:** If the date is blank, check Last Touched. If 7+ days have passed since Last Touched, the prospect is overdue — add them to `due_followup_list` anyway. This catches cases where the previous step failed to set the next action date (e.g., after an objection reply was sent).

---

### Step 2b — Handle TIMING REPLIES immediately (no Keith approval needed)

**⚠️ TIMING REPLIES = AGREEMENT TO MEET. Draft immediately — but ALWAYS confirm with Keith before sending.**

For each prospect in `timing_reply_list`:
1. **Read `_shared/messaging-framework.md` Template H → Timing reply flow.**
2. **Check Keith's Google Calendar** using `gcal_find_my_free_time` or `gcal_list_events` to find available slots.
3. **Match the prospect's reply to the correct scenario** (specific date+time, date range, yes-but-no-date, or deferred).
4. **Draft the reply** and run the pre-send checklist.
5. **Present the final draft to Keith** (via Telegram or Cowork chat) and ask: "Ready to send this?" **Wait for explicit confirmation before sending on LinkedIn.**
6. **After Keith confirms → send on LinkedIn.**
7. **Send Keith a Telegram notification** (informational):
   ```
   📅 *[Name] ([Company]) wants to meet!*
   They said: "[exact reply]"
   → Replied with: [your response summary, e.g. "Suggested Thu 26 Mar 2-3pm SGT"]
   → Waiting for their email to send calendar invite.
   ```
6. **Update tracker:** Stage → "Replied - Scheduling", Last Touched → today, Notes → append reply details.
7. **If they already provided an email** in their reply → trigger `_shared/meeting-booking.md` immediately.

---

### Step 3 — Handle ACCEPTED prospects only (no replies yet)

For each prospect in `accepted_list`:
1. **Read `_shared/messaging-framework.md` Template B** if not already loaded. Check LEARNINGS.md for patterns.
2. If tracker has a pre-drafted Day 3 message → use it. If not → draft fresh using Template B (≤ 3 sentences, casual, ASEAN honorifics, JKT/SGT timezone). **Run pre-send checklist.**
3. Send to Keith via Telegram for approval. Capture `message_id`, poll per `_shared/telegram-rules.md`.
4. After approval: Click "Message" on their profile. Paste approved message. Send. Wait 3–5 seconds between prospects.
5. Update tracker: Stage → "B - Follow-up Day 3", Last Touched → today, Next Action Date → today + 4 days, Follow-up Day 3 → append ` [SENT]`

**⚠️ Do NOT send any follow-up messages to prospects in `replied_list` or `due_followup_list` yet. Those are handled after Keith reviews replies.**

---

### Step 4 — Telegram summary + MANDATORY WAIT FOR REPLIES

Send ONE Telegram message combining everything:

```
💬 *On-Demand Follow-up Update — [Date]*

[If any acceptances:]
✅ *Accepted + Day 3 sent:*
• [Name] ([Company]) — first message sent

[If any due follow-ups (no reply, just due):]
📩 *Due for next follow-up:*
• [Name] ([Company]) — Day [X] due today

[If ANY replies — THIS IS THE CRITICAL PART:]
💬 *Replies received — need your call:*

• *[Name]* ([Company]) — currently at [stage]:
"[paste their EXACT reply text here — every word]"

[Repeat for each reply]

⤴️ _Swipe-reply with instructions for each reply above._
_e.g. "Draft a reply to Saleem and ask for a meeting" / "Drop [Name]" / "Saleem isn't negative, respond softly" / "OK send the due follow-ups"_
```

**If there are NO replies and NO acceptances and NO due follow-ups** → no Telegram message. Skip to Step 6.

**If there are acceptances or due follow-ups but NO replies** → send the summary, then proceed to Step 5 (send due follow-ups) without waiting.

---

### ⛔ Step 4b — MANDATORY WAIT (if ANY non-timing replies exist in `replied_list`)

**THIS IS A HARD STOP.** Note: `timing_reply_list` prospects were already handled in Step 2b — they do NOT go through this wait.

If `replied_list` is not empty:

1. You already sent the Telegram in Step 4. **Capture the `message_id`.**
2. **STOP COMPLETELY. Do NOTHING else.** No more Telegram messages. No follow-ups. No "which accounts?" No tracker updates for replied prospects.
3. Poll for Keith's swipe-reply every 15 seconds. Match `reply_to_message.message_id` to your Step 4 `message_id`.
4. **Keep polling for up to 60 minutes.**

**When Keith replies, follow his instructions EXACTLY:**

| Keith says | What to do |
|---|---|
| "Draft a reply to [Name]" / "ask for a meeting" / "respond softly" | → Go to REPLY DRAFTING below |
| "Not negative" / "it's a challenge" / any reclassification | → Do NOT update stage. Go to REPLY DRAFTING with Keith's framing. |
| "Find a slot" / "book it" / "they want to meet" | → Agent missed a timing reply. Route to Step 2b timing flow — check calendar, suggest slot, no more selling. |
| "Drop [Name]" | → Stage → "Cycle Complete", Notes → "Dropped per Keith [date]" |
| "OK" / "move on" / "send the follow-ups" | → Proceed to Step 5 |
| No reply after 60 minutes | → Leave replied prospects UNCHANGED in tracker. Proceed to Step 5. |

**⚠️ If Keith doesn't reply within 60 minutes, do NOT classify or close the replied prospects yourself. Leave them exactly as they are. Keith will handle them next run or manually.**

---

### REPLY DRAFTING (when Keith asks you to draft a reply)

⚠️ **This section ONLY runs after Keith explicitly instructs you to draft.** Keith's instruction IS the classification — e.g. "respond softly" tells you this is a soft objection, "ask for a meeting" tells you to use a meeting-ask approach. You are now selecting a template structure, not deciding what the reply means.

1. **Read the full LinkedIn conversation** — navigate to the messaging thread. Read ALL messages exchanged, not just the latest. You need full context.
2. **Select the objection template type** using Template G Step 1 in `_shared/messaging-framework.md`, informed by Keith's instruction:
   VENDOR-LOCK-IN, TIMING, AUTHORITY-REDIRECT, BUSY-BRUSHOFF, BUDGET-PRIORITY, or CURIOSITY-HESITATION
3. **Check LEARNINGS.md** → Reply-Handling Outcome Log. If prior patterns exist for this objection type, prefer the approach that converted best.
4. **Draft using Template G's 3-part structure:**
   - Para 1: ACKNOWLEDGE & THANK (validate, don't argue)
   - Para 2: SOCIAL PROOF PIVOT (what their industry peers are doing)
   - Para 3: SOFT MEETING ASK (two specific time slots)
5. **Run the pre-send checklist** including OBJECTION REPLY CHECKS.
6. **Send draft to Keith via Telegram for approval:**
   ```
   ✏️ *Draft reply to [Name] ([Company])*
   Objection type: [type]

   ---
   [the drafted message]
   ---

   ⤴️ _APPROVE / EDIT / SKIP — swipe-reply_
   ```
7. **Wait for Keith's approval** (capture message_id, poll every 15 seconds, up to 60 minutes).
8. APPROVE → send on LinkedIn → update tracker (Stage → "D - Objection Reply Sent", Last Touched → today, **Next Action Date → today + 3 days**) → log to LEARNINGS.md. ⚠️ The Next Action Date is CRITICAL — without it, the follow-up chain breaks and the prospect falls through the cracks.
9. EDIT → apply Keith's edits, re-send for approval.
10. SKIP → do not send. Leave tracker unchanged for this prospect.

**Log to LEARNINGS.md → `### Reply-Handling Outcome Log`:**
```
[YYYY-MM-DD] REPLY-OUTCOME | Name | Company | Objection Type | Reply Approach | Cialdini Used | PENDING
```

---

### Step 5 — Send due follow-ups (non-reply prospects only)

**Only run this after Step 4b is fully resolved (Keith replied or 60 minutes elapsed).**

For each prospect in `due_followup_list` (prospects who did NOT reply but are due for their next message):

1. **Read the prospect's Sequence Stage column** to determine which message to draft:
   - Stage = "B - Follow-up Day 3" or "Day 3 Sent" → draft **Template C (Day 7)** message
   - Stage = "Day 7 Sent" → draft **Template D (Day 14)** message with calendar CTA
   - Stage = "Day 14 Sent" and 7+ days elapsed → **no message** — mark completed (see below)
   - Stage = "D - Objection Reply Sent" and 3+ days elapsed with no response → draft **Template D (Day 14)** break-up text (graceful exit, zero pressure)
   - Stage = "E - Objection Follow-up Sent" and 3+ days elapsed with no response → **no message** — mark Cycle Complete

2. **Draft using `_shared/messaging-framework.md`** — read the correct template section (C, D, or E). Apply ASEAN honorifics. Run pre-send checklist.

3. **Send draft via Telegram for Keith's approval.** Capture `message_id`. Poll for swipe-reply (up to 10 min). Follow `_shared/telegram-rules.md` matching protocol.

4. After approval: send on LinkedIn using `_shared/linkedin-execution.md`.

5. Update tracker: Stage → next stage, Last Touched → today, Next Action Date → appropriate date.
   - Day 7 sent → Next Action Date = today + 7 days
   - Day 14 sent → Next Action Date = today + 14 days

6. **Log outcome** to LEARNINGS.md for each follow-up sent.

For Day 14 expired (no reply 7+ days after Day 14): Stage → "Cycle Complete", Notes → "Full sequence completed [date]". Telegram notice: "📋 [Name] ([Company]) — cycle complete, no reply after Day 14."

For objection follow-up expired (no reply 3+ days after break-up text): Stage → "Cycle Complete", Notes → "Cycle complete, no reply after objection break-up [date]". Telegram notice: "📋 [Name] ([Company]) — cycle complete, no reply after objection follow-up."

---

### Step 5b — Re-engage check (Cycle Complete prospects)

**After processing all due follow-ups, scan for re-engage candidates.**

For each On-Demand "Cycle Complete" prospect:

**Check eligibility (ALL must be true):**
- Notes contain evidence of an objection reply (mentions "objection", "Template G", "challenge", or previous stage was D/E)
- The prospect went SILENT (Notes do NOT contain "hard no", "not interested", "unsubscribe", or "do not contact")
- Last Touched is 7+ days ago
- NOT already "X - Closed" or "F - Re-engage Sent"

**⚠️ ESCALATION RISK WARNING:** If the prospect's original objection was BUDGET-PRIORITY (cost objection), re-engaging may ESCALATE rather than soften their stance. On 2026-04-07, Saleem Mohammed (M1) doubled down with "lets not waste time" after Template I re-engage. For cost-objection prospects, recommend CLOSE over SEND in the Telegram alert to Keith. Let Keith decide — do NOT default to Send.

**For each qualifying prospect → Telegram alert:**
```
🔄 *Re-engage candidate: [Name] ([Company])*
Went silent after [objection type] objection reply on [date].
Last message was [X] days ago.

→ Send Template I re-engage? Or mark X - Closed?
⤴️ _Swipe-reply: "Send" / "Close" / "Skip"_
```

- **Keith says "Send"** → Draft Template I. Apply ASEAN honorifics. Run pre-send checklist. Telegram approval (show exact text). Send on LinkedIn. Stage → "F - Re-engage Sent", Last Touched → today, Next Action Date → today + 14 days.
- **Keith says "Close"** → Stage → "X - Closed". Notes → "Permanently closed per Keith [date]."
- **Keith says "Skip" or no reply** → Leave as Cycle Complete. Check again next run.

### Step 5c — F - Re-engage Sent prospects

For each On-Demand "F - Re-engage Sent" prospect:

**Check for reply:** Same as Step 2 (navigate to messaging thread, check for new messages).
- If replied → standard reply handling (copy text → Telegram → Keith decides).
- If no reply and 14+ days since re-engage sent → Stage → "X - Closed". Notes → "Re-engage sent, no reply after 14 days. Permanently closed [date]." Telegram notice. **Sequence truly ends.**

---

### Step 6 — Continue to new outreach

⚠️ **ONLY reach this step after ALL of the above is complete:**
- All acceptances handled (Step 3) ✓
- All replies shown to Keith and instructions followed (Step 4b) ✓
- All due follow-ups sent (Step 5) ✓
- All re-engage candidates flagged (Step 5b) ✓
- All F - Re-engage Sent prospects checked (Step 5c) ✓

Now continue to Phase 0 (collect new accounts from Keith).
