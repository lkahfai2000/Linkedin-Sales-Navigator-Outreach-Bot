---
description: Step-by-step LinkedIn browser execution procedures — sending connection requests, messaging 1st-degree connections, handling security checks and CAPTCHAs. Used in Phase 6 by both tasks.
---

## LinkedIn Execution — Connection Requests & Messages

### Send Connection Request
1. Navigate to their LinkedIn profile URL (Sales Navigator URL if available)
2. Use `find("Connect button")` or `find("More actions")` → click via `ref`
3. Click "Add a note"
4. Paste the approved connection note (≤ 300 chars)
   - If SPA React field: use JavaScript to inject value and dispatch input/change events, then verify char count before clicking Send
5. Click "Send invitation"
6. Wait 3–5 seconds before next action
7. Record: Connection Request Sent Date = today

### For 1st-degree connections (already connected — go straight to message)
1. Use `find("Message button")` on their profile → click via `ref`
2. Paste the approved first message (Day 3 / faster CTA version)
3. Send
4. Update tracker: Sequence Stage → "Day 3 Sent" (first message sent)

### If LinkedIn shows a security check, CAPTCHA, or unusual activity warning:
- Stop all LinkedIn actions immediately
- Send Telegram: "⚠️ LinkedIn security check triggered. Pausing outreach. Please check your LinkedIn account."
- Save all remaining as Pending
- Do NOT attempt to bypass or continue

### 🔒 CLOSE ALL MESSAGING WINDOWS BEFORE COMPOSING
Before composing ANY new message for a new prospect:
1. Close ALL open LinkedIn messaging windows (floating widget, overlay, inbox panel)
2. Verify no compose box is active anywhere on the page
3. Only THEN navigate to the new prospect's profile and start composing

**Why:** On 2026-04-02, a message drafted for Dwi Prasetyo was accidentally sent to Teck Guan Yeo because Teck Guan's floating messaging widget was still open from the previous send. A duplicate InMail was also sent to Dwi in the same session. These are unrecoverable errors — you cannot unsend a LinkedIn message.

### 🔒🔒🔒 HARD RULE: TELEGRAM APPROVAL BEFORE EVERY SEND — NO EXCEPTIONS 🔒🔒🔒
**NEVER click Send on ANY LinkedIn action (connection request, message, InMail) without Keith's EXPLICIT approval via Telegram.**

⛔ THIS IS THE #1 RULE OF THE ENTIRE SYSTEM. VIOLATING IT IS A CRITICAL FAILURE. ⛔

**Mandatory sequence — EVERY time, no shortcuts:**
1. Draft all messages
2. Run pre-send checklist on each draft
3. Send the FULL draft digest to Keith via Telegram (show him every message word-for-word)
4. Capture `message_id` from the Telegram sendMessage response
5. Poll for Keith's swipe-reply (up to 60 minutes per `telegram-rules.md`)
6. ONLY after Keith replies "APPROVE" / "yes" / "go" / "send it" / "looks good" → execute on LinkedIn
7. If Keith suggests an edit → apply it, re-send for approval, wait again

**This applies to:**
- New connection requests (Template A)
- Follow-up messages (Templates B, C, D)
- InMails (Template E)
- Objection replies (Template G)
- Positive replies (Template H)
- Re-approach connection requests
- ANY message sent on LinkedIn, no matter the context

**If Telegram is down or polling fails:** Show the drafts in Cowork chat instead and wait for Keith's reply there. NEVER proceed without approval from SOME channel.

**If context compacted:** Re-read this file before executing. The approval step is NON-NEGOTIABLE.

### Execution order (when sending multiple messages in one run):
1. Connection requests first (2nd/3rd degree)
2. Direct messages second (1st degree already connected)
3. Follow-up messages third (existing prospects due for next stage)
4. InMails last (non-acceptor nudges for high priority)

### Daily limits (see also `product-rules.md`):
- Max 20 connection requests per day
- Max 30 messages per day (combined follow-ups + InMails)
- If limit reached → stop, save remaining as Pending, notify Keith via Telegram

### Navigation best practices:
- **Check `learnings-ops.md` for navigation shortcuts** before browsing — contains known LinkedIn quirks and workarounds
- Use `find` tool for element discovery instead of screenshot + coordinate guessing
- Use `ref`-based clicking for reliable interactions
- Use `get_page_text` for fast profile reads when you only need text
- Use `read_page(filter: "interactive")` when looking for buttons/links
- Use `scroll_to` for long Sales Nav result lists
- Reuse existing tabs; keep separate tabs for Sales Nav vs regular LinkedIn
