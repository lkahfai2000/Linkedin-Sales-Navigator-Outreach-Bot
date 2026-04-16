---
description: The 5-stage follow-up engine that runs every weekday (Mon-Fri) for Weekly-sourced prospects. Handles acceptance detection (via fast sent-invitations check), Day 3/7/14 message sending, reply monitoring, non-acceptor nudges, and cycle completion. The most frequently used phase file.
---

## FOLLOW-UP SEQUENCE — runs every weekday for WEEKLY prospects ONLY

⚠️ **CYCLE OWNERSHIP: Only process prospects where Source = "Weekly" (column 6).** Skip ALL rows where Source = "On-Demand".

### ⛔ REPLY OWNERSHIP RULE

**You do NOT decide what a prospect's reply means. Keith does.** When a prospect replies:
- Do NOT classify it as positive, negative, objection, or anything else.
- Do NOT update the tracker stage to "Replied Negative" or "X - Completed" or any terminal stage.
- Do NOT close the sequence.
- ONLY: copy the exact reply text → show it to Keith via Telegram → wait for Keith's instructions.

---

### ⚠️ PROCESSING ORDER — OLDEST FIRST (MANDATORY)

**Before processing ANY stage, sort all "Connection Sent" prospects by Last Touched (ascending — oldest first).** This ensures overdue prospects are never deprioritized behind newer ones. The same oldest-first rule applies to Day 3, Day 7, Day 14, and Objection stages.

### 🚨 STALE PROSPECT ALERT — runs BEFORE any stage processing

**Before starting Stage 1, scan ALL active prospects (any non-terminal stage) for stale entries:**

```
For each active prospect:
  If Next Action Date is 2+ days in the past → add to stale_list
  If Next Action Date is EMPTY and Last Touched is 3+ days ago → add to stale_list
```

**If `stale_list` is not empty, send an IMMEDIATE Telegram alert:**
```
🚨 *Stale prospects detected — [X] overdue*

These prospects have overdue Next Action Dates and may have been missed:

[For each: • Name (Company) — Stage: [stage], Last Touched: [date], Next Action: [date or EMPTY]]

→ Processing them now in this run.
```

**Then continue with Stage 1 — but process stale prospects FIRST within each stage.**

---

### STAGE 1 — "Connection Sent" prospects

**Acceptance check — per-profile method (reliable, no pagination issues):**

For each "Connection Sent" prospect (oldest first by Last Touched):
1. Navigate to their LinkedIn profile URL from the tracker.
2. Wait 3 seconds for page load.
3. Check connection degree indicator on profile:
   - **"1st" badge or "Message" as primary CTA** → **ACCEPTED** ✅
   - **"2nd" / "3rd" badge or "Connect" as primary CTA** → **Still Pending** ❌
4. Wait 2-3 seconds before checking next prospect (human-like pace).

**⚠️ DO NOT rely on the sent invitations page (`/mynetwork/invitation-manager/sent/`) as the primary check.** That page requires pagination (Load More) for 10+ pending invitations and items get missed. Use the per-profile method above. The sent invitations page can be used as a QUICK SCAN supplement, but the per-profile check is authoritative.

Cross-reference results against "Connection Sent" prospects in tracker.

**→ ACCEPTED:**
- Telegram alert: "✅ [Name] ([Company]) accepted your connection request."
- **Check LEARNINGS.md patterns** for this prospect's industry/title before drafting.
- Draft Day 3 message using **Template B** from `_shared/messaging-framework.md`. Use the tracker's Follow-up Day 3 column if already pre-drafted; otherwise draft fresh using Template B. **Apply ASEAN honorifics** (Pak/Bu for Indonesian). Run pre-send checklist.
- Include in Telegram approval digest — wait for approval. **Capture `message_id`. Match replies per `_shared/telegram-rules.md`.**
- After approval: click Message → paste → send (follow `_shared/linkedin-execution.md`)
- Update tracker: Stage → "Day 3 Sent", Last Touched → today, Next Action Date → today + 7 days
- **Log OUTCOME** to LEARNINGS.md

**→ Still Pending, fewer than 3 days:**
- Skip. Set Next Action Date = tomorrow.

**→ Still Pending, 3–6 days:**
- Draft non-acceptor nudge (template below)
- Include in Telegram digest for approval
- After approval: send via InMail or Message
- Update tracker: Stage → "Nudge Sent", Next Action Date → today + 7 days

**→ Still Pending or Nudge Sent, 7+ days:**
- Mark Stage → "No Response", note "No acceptance after 7 days — [date]"
- Telegram: "📋 [Name] ([Company]) didn't accept after 7 days. Marked No Response."

**Non-acceptor nudge template:**
```
[Name], [category] in [region] have been [topic] — keen to connect and exchange notes.

Keith, Freshworks.
```
Under 200 chars. No pitch. No product names. Same tone as Template A — casual, peer-to-peer.
- ID male: "Pak [First Name]". ID female: "Bu [First Name]".
- ❌ NEVER: "just following up" / "following up on my connection request" / "reaching out because".
- This is essentially a re-send of the connection note's spirit via InMail/message. Keep it short.

---

### STAGE 2 — "Day 3 Sent" prospects

**Step 1 — Check for reply:**
- Navigate to messaging thread → check if prospect sent any new message since Day 3
- If replied:
  1. **Copy their EXACT reply text.** Do NOT classify it.
  2. Send Telegram alert with the reply text:
     ```
     💬 *[Name]* ([Company]) replied:
     "[exact reply text]"

     ⤴️ _Any instructions? Swipe-reply. e.g. "Craft a meeting reply" / "Drop" / "OK"_
     ```
  3. **Capture `message_id`.** Poll for Keith's swipe-reply per `_shared/telegram-rules.md` — ONLY accept replies where `reply_to_message.message_id` matches. Wait up to 60 minutes.
  4. **Keith gives instructions** → select objection template type using **Template G** Step 1 in `_shared/messaging-framework.md` (informed by Keith's instruction). Check LEARNINGS.md for prior objection patterns. Draft using Template G (objection) or **Template H** (positive reply). Apply ASEAN honorifics. Run pre-send checklist (including OBJECTION REPLY CHECKS). Send draft to Keith via Telegram for approval (capture new `message_id`, poll). After approval: send on LinkedIn. **Update tracker: Stage → "D - Objection Reply Sent", Last Touched → today, Next Action Date → today + 3 days.** Log `REPLY-OUTCOME` to LEARNINGS.md.
  5. **Keith says "OK" or no reply after 3 min** → Update Stage → "Replied". Stop sequence for this prospect. Log OUTCOME to LEARNINGS.md.

**Step 2 — No reply and Next Action Date ≤ today:**
- Draft **Template C (Day 7)** message using `_shared/messaging-framework.md`. Check LEARNINGS.md patterns first. Apply ASEAN honorifics. Run pre-send checklist.
- Include in Telegram digest. **Capture `message_id` and match replies per telegram-rules.md.** After approval: send using `_shared/linkedin-execution.md`.
- Update Stage → "Day 7 Sent", Last Touched → today, Next Action Date → today + 7 days. Log OUTCOME to LEARNINGS.md.

**Step 3 — No reply, Next Action Date in future:**
- Skip.

---

### STAGE 3 — "Day 7 Sent" prospects

**Step 1 — Check for reply:** Same as Stage 2 Step 1 (copy exact text → Telegram → capture message_id → poll → follow Keith's instructions → Template G/H if instructed).

**Step 2 — No reply and due:** Draft **Template D (Day 14)** message with calendar CTA using `_shared/messaging-framework.md`. Apply ASEAN honorifics. Run pre-send checklist. Telegram approval with message_id matching per `_shared/telegram-rules.md`. After approval: send. Update Stage → "Day 14 Sent", Next Action Date → today + 7 days. Log OUTCOME to LEARNINGS.md.

---

### STAGE 4 — "Day 14 Sent" prospects

**Step 1 — Check for reply:** Same as Stage 2 Step 1 (copy exact text → Telegram → capture message_id → poll → follow Keith's instructions → Template G/H if instructed).

**Step 2 — No reply and 7+ days since Day 14:** Stage → "Cycle Complete". Notes → "Full sequence completed. No reply after Day 14. [date]". Telegram notice: "📋 [Name] ([Company]) — cycle complete, no reply." Log OUTCOME to LEARNINGS.md. **Cycle ends.**

---

### STAGE 4b — "D - Objection Reply Sent" prospects

**Step 1 — Check for reply:** Same as Stage 2 Step 1 (copy exact text → Telegram → capture message_id → poll → follow Keith's instructions).

**Step 2 — No reply and 3+ days since objection reply (Next Action Date ≤ today OR empty + 3d since Last Touched):**
Draft a **Template D (Day 14)** break-up text. This is a graceful, zero-pressure final message — NOT a re-pitch or re-argument of their objection. Frame it as: "no worries if the timing's off, perhaps we can speak [dates]?" Run pre-send checklist. Telegram approval. After approval: send on LinkedIn. Update Stage → "E - Objection Follow-up Sent", Last Touched → today, Next Action Date → today + 3 days.

**Step 3 — No reply and 3+ days since break-up text sent:**
Stage → "Cycle Complete". Notes → "Objection follow-up completed, no further reply. [date]". Telegram notice. **Cycle ends.**

---

### STAGE 4c — "Cycle Complete" prospects (re-engage candidates)

**This stage catches prospects who went silent after an objection reply and are eligible for one final re-engage attempt.**

**Step 1 — Check eligibility:**
Scan all "Cycle Complete" prospects. A prospect qualifies for re-engage if ALL of these are true:
- Notes contain evidence of an objection reply (mentions "objection", "Template G", "challenge", or previous stage was D/E)
- The prospect went SILENT (Notes do NOT contain "hard no", "not interested", "unsubscribe", or "do not contact")
- Last Touched is 7+ days ago (enough cooling-off time)
- Stage is NOT already "X - Closed" or "F - Re-engage Sent"

**Step 2 — For each qualifying prospect:**
Send Telegram alert:
```
🔄 *Re-engage candidate: [Name] ([Company])*
Went silent after [objection type] objection reply on [date].
Last message was [X] days ago.

→ Send Template I re-engage? Or mark X - Closed?
⤴️ _Swipe-reply: "Send" / "Close" / "Skip"_
```
Capture `message_id`. Poll for Keith's reply (up to 60 minutes per `telegram-rules.md`).

**⚠️ ESCALATION RISK WARNING:** If the prospect's original objection was BUDGET-PRIORITY (cost objection), re-engaging may ESCALATE rather than soften their stance. On 2026-04-07, Saleem Mohammed (M1) doubled down with "lets not waste time" after Template I re-engage. For cost-objection prospects, recommend CLOSE over SEND in the Telegram alert to Keith. Let Keith decide — do NOT default to Send.

**Step 3 — Keith says "Send":**
Draft **Template I** from `_shared/messaging-framework.md`. Apply ASEAN honorifics. Run pre-send checklist. Send draft to Keith via Telegram for approval (show exact text). After approval: send on LinkedIn. Update Stage → "F - Re-engage Sent", Last Touched → today, Next Action Date → today + 14 days. Log OUTCOME to LEARNINGS.md.

**Step 4 — Keith says "Close":**
Stage → "X - Closed". Notes → "Permanently closed per Keith [date]." Telegram notice.

**Step 5 — Keith says "Skip" or no reply:**
Leave as Cycle Complete. Check again next run.

---

### STAGE 4d — "F - Re-engage Sent" prospects

**Step 1 — Check for reply:** Same as Stage 2 Step 1 (copy exact text → Telegram → capture message_id → poll → follow Keith's instructions → Template G/H if instructed).

**Step 2 — No reply and 14+ days since re-engage sent:**
Stage → "X - Closed". Notes → "Re-engage sent, no reply after 14 days. Permanently closed [date]." Telegram notice: "📋 [Name] ([Company]) — re-engage got no reply. Permanently closed." Log OUTCOME to LEARNINGS.md. **Sequence truly ends. No further outreach.**

---

### STAGE 5 — "Replied" / "Replied - Scheduling" / "Meeting Booked"

No automated follow-up. Handled manually by Keith or triggers meeting-booking.md.

---

### HIGH PRIORITY InMail — use **Template E** (non-acceptors 7+ days, High priority accounts only)
1. Draft using **Template E** from `_shared/messaging-framework.md`. Apply ASEAN honorifics. Run pre-send checklist.
2. Navigate to LinkedIn profile
3. Click "InMail" or "Message"
4. Paste approved InMail draft
5. Send
6. Record InMail sent date. Log OUTCOME to LEARNINGS.md.
