# Shared Operational Learnings — LinkedIn Navigation, Chrome, Browser, Tracker

> Both daily and on-demand tasks read this file at startup. Both tasks write to it when they discover something new.
> These learnings apply to ALL LinkedIn browser automation — they're not task-specific.
> Format: `[YYYY-MM-DD] CATEGORY: learning`
> **Never delete entries. Only append.**

---

## LINKEDIN NAVIGATION

[2026-03-13] ACCEPTANCE CHECK — FAST METHOD: To check if connection requests were accepted, go to LinkedIn sent invitations page (`/mynetwork/invitation-manager/sent/`) first. Anyone NOT in the pending list has either accepted or withdrawn. This is much faster than visiting each profile individually. Only visit individual profiles to CONFIRM acceptance (check for 1st degree badge).

[2026-03-13] SENT INVITATIONS SCROLL: The sent invitations page loads in batches. Scroll down 2-3 times to load all pending invitations. Older invitations appear further down. If a prospect sent recently is not visible, scroll more before concluding they accepted.

[2026-03-13] SALES NAV URL INTERCEPTION: When navigating to a regular LinkedIn URL (like `/mynetwork/invitation-manager/sent/`) from a Sales Navigator tab, LinkedIn may redirect to Sales Nav. Fix: open a NEW tab for regular LinkedIn pages. Don't reuse a Sales Nav tab.

[2026-03-13] SALES NAV 1ST DEGREE BADGE: On Sales Navigator profiles, "1st" appears next to the name if they're connected. The primary CTA button also changes from "Connect" to "Message". Both are reliable acceptance indicators.

[2026-03-13] PROFILE 404: Some LinkedIn profile URLs become invalid over time (profile deleted, URL changed). If a profile returns 404, flag it in the tracker Notes column and in Telegram alert. Don't retry — it won't resolve. Example: Jason Chin (`linkedin.com/in/jason-chin-sg`) returned 404.

[2026-03-13] CONNECTION REQUEST — ALREADY PENDING: LinkedIn blocks duplicate connection requests. If a prospect already has a pending request from months ago, the "Connect" button won't work. Log this in Notes: "Connection request already pending since [date]" and monitor for acceptance instead.

## SALES NAVIGATOR SEARCH

[2026-03-13] SEARCH FILTER ORDER: Apply Company filter first, then Geography (SG, ID), then add title keywords one by one. Sales Nav sometimes drops filters if too many are added at once.

[2026-03-13] LINKEDIN URL FROM SALES NAV: Sales Nav profile URLs (`/sales/lead/ACw...`) are different from regular LinkedIn URLs (`/in/name`). Store the Sales Nav URL in the tracker — it's more reliable and always resolves. Regular LinkedIn vanity URLs can change or 404.

## MESSAGING

[2026-03-13] LINKEDIN MESSAGE INPUT: LinkedIn's message compose box is a contenteditable div, not a standard input. When pasting text, use the click-then-type approach. Verify the text appeared before clicking Send. Paragraph breaks require Shift+Enter in LinkedIn messaging.

[2026-03-13] SALES NAV vs LINKEDIN MESSAGING: Messages sent via Sales Navigator appear in a separate "Sales Navigator inbox" — not in regular LinkedIn messaging. For follow-up consistency, prefer sending messages from regular LinkedIn (not Sales Nav) so the full conversation thread is visible in one place.

[2026-03-13] PRE-SEND CHECKLIST ENFORCEMENT: A message sent to Prem Pal Gangwar (UOB) on 13 Mar 2026 violated multiple rules: "is a real challenge" (ASEAN cultural violation), "good to connect" (filler opening), no paragraph breaks (wall of text), no specific call-day CTA, product name in first message. The pre-send checklist was added to prevent this. ALWAYS run every draft through the checklist before sending.

## EXCEL / TRACKER

[2026-03-13] ROW INSERTION: Never use `ws.max_row` directly — it includes empty rows from previous deletions. Walk backwards from max_row to find the actual last populated row, then write at row+1.

[2026-03-13] DUPLICATE CHECK: After writing new rows, re-read the sheet and verify no Name+Company duplicates exist. Previous sessions created duplicates at rows 211+ due to the max_row bug.

[2026-03-13] STAGE PREFIX MATCHING: Stages in the tracker may have letter prefixes like "A - ", "B - ", "X - ". Always strip the prefix before comparing. "A - Connection Sent" should match "Connection Sent".

[2026-03-13] SOURCE COLUMN IS SACRED: Column 6 (Source) must match the task: "Weekly" for daily task, "On-Demand" for on-demand task. Never leave it blank. This is how cycle ownership is enforced.

## TELEGRAM

[2026-03-13] REPLY ISOLATION: Both daily and on-demand tasks share the same Telegram bot. Always capture `message_id` from sendMessage response and only accept replies where `reply_to_message.message_id` matches. This prevents one task from stealing the other's replies.

## CHROME / BROWSER

[2026-03-13] CHROME CHECK FIRST: Always call `tabs_context_mcp` before any LinkedIn work. If Chrome is not connected, the entire run should be aborted with a Telegram alert. Don't attempt blind operations — they silently fail.

[2026-03-13] TAB REUSE: Reuse existing tabs when possible to avoid tab proliferation. But use separate tabs for Sales Nav vs regular LinkedIn to avoid URL interception issues.

[2026-03-15] USE `find` TOOL FOR ELEMENT DISCOVERY: Instead of taking a screenshot and guessing coordinates, use `find` with natural language queries (e.g., `find("Connect button")`, `find("Send invitation")`, `find("Message input")`). Returns ref IDs that can be used directly in click actions. Much faster and more reliable than coordinate-based clicking.

[2026-03-15] REF-BASED CLICKING: The `computer` tool now supports `ref` parameter as an alternative to `coordinate` for click actions. After using `find` or `read_page` to get a ref ID, click with `computer(action: "left_click", ref: "ref_123")`. Eliminates missed clicks from coordinate drift.

[2026-03-15] `scroll_to` FOR LONG LISTS: Use `computer(action: "scroll_to", ref: "ref_X")` to scroll Sales Nav result lists or profile sections into view. Better than blind scroll-down-and-screenshot loops.

[2026-03-15] `get_page_text` FOR FAST PROFILE READS: Use `get_page_text` to extract all visible text from a LinkedIn profile in one call. Faster than `read_page` when you just need title/company/about text and don't need interactive elements.

[2026-03-15] `read_page(filter: "interactive")` FOR ACTION PAGES: When looking for buttons/links/inputs (e.g., on connection request dialogs, messaging windows), use `read_page(filter: "interactive")` to get only clickable elements. Much smaller output than full page tree.

## SCHEDULING

[2026-03-13] EOD ACCEPTANCE CHECK: After sending connection requests, schedule a one-time 5pm SGT check for the same day. This catches same-day acceptances and allows immediate first message send while the prospect is still warm.

[2026-03-16] SALES NAV MESSAGING TEXTAREA: Sales Navigator inbox uses a standard TEXTAREA (not a contenteditable div) for message composition. Do NOT use keyboard `type` for multi-paragraph messages — use: (1) write message to clipboard via `navigator.clipboard.writeText(msg)`, (2) click the textarea, (3) press Cmd+V to paste. This preserves paragraph breaks and React state correctly.

## SALES NAVIGATOR SEARCH — CONTINUED

[2026-03-16] CHANGED JOBS FILTER EFFICIENCY: When 2,000+ raw results exist, toggling "Changed jobs" (Recently Changed Jobs) filter in Sales Nav reduces results to ~150-200 warm prospects, making manual FA cross-check feasible. The filter maps to `RECENTLY_CHANGED_JOBS / RPC` in the search URL.

[2026-03-16] GEOGRAPHY FILTER DRIFT: Sales Nav can silently drop the Geography filter when applying additional filters. Symptom: results showing Malaysia, India, US. Fix: After each new filter added, verify Geography chips (Singapore ×, Indonesia ×) are still visible in the left sidebar. If missing, re-add manually via "Add locations" combobox.

[2026-03-16] PAGINATION BANNER INTERFERENCE: LinkedIn's "Claude is active in this tab group" notification banner can cover page number buttons in Sales Nav pagination. Close the banner (X button) before clicking page numbers, otherwise clicks land on the pagination button beneath the banner, navigating to page 3 instead of page 2 as intended.

[2026-04-06] RE-ENGAGE TEMPLATE ADDED (Template I): For prospects who went silent after an objection reply — ultra low-commitment "just 20 min to see if there's a fit" message. No product, no social proof, no re-argument. New stages: F - Re-engage Sent (14-day window) → X - Closed (permanent). First use: Saleem Mohammed (M1, BUDGET-PRIORITY objection, went silent after TCO social proof reply).

[2026-04-06] TELEGRAM APPROVAL ENFORCEMENT: On-demand task sent 6 connection requests without Telegram approval on Apr 1 (Bank Sinarmas re-approaches + new connections). Root cause: context compaction dropped the approval instruction. Fix: approval rule added to 4 layers — task prompt (first line), SKILL.md (Absolute Rule #1), linkedin-execution.md (7-step mandatory sequence), and "no implied approval" language.

[2026-04-06] TELEGRAM POLLING TIMEOUT INCREASED: All polling timeouts increased to 60 minutes (from 3-10 min). Keith often replies after 7+ minutes. Previous 5-min timeout caused the on-demand task to miss Keith's account reply.

[2026-03-16] ICP DISQUALIFICATION — CLIENT-FACING ROLES AT IT SERVICES FIRMS: At IT consulting/services companies (NCS Group, Accenture, TCS, Infosys, Cognizant, etc.), roles like "Lead IT Architect", "Solutions Architect", "Practice Lead", "Delivery Manager" are client-facing — they build solutions for clients, not buyers of internal IT tools. Only target people with clearly internal IT titles (Head of IT, IT Director, CIO, IT Ops Manager) at these firms. Skip all architect/delivery/practice roles at IT services companies.

[2026-03-16] PARTIAL MATCH HAZARD FOR FA CROSS-CHECK: Using Python partial string matching (e.g., checking if any word appears in FA list) produces false positives for common words like "group", "bank", "indonesia". Always use the full FA list dump (openpyxl + exact name match with appropriate fuzzy tolerance) and visually verify matches before including a company.

[2026-03-16] TELEGRAM REPLY DISAMBIGUATION: When multiple messages exist in a session, a reply from Keith to message N is ONLY valid for workflow waiting on message N. A "No new outreach for today" reply to an on-demand prompt (different message ID) does NOT count as rejection of the Monday scheduled digest — but should be treated as a strong intent signal. When in doubt, do NOT execute outreach without explicit approval tied to the correct message_id.

[2026-03-16] CONNECTION NOTE MODAL — TYPE vs PASTE: LinkedIn's "Add a note to your invitation" modal renders its text input in a non-standard way — `document.querySelectorAll('textarea')` and `[contenteditable]` both return 0 results, and clipboard paste (Cmd+V) fails even after clicking the field. Fix: use `computer(action: "triple_click", coordinate: [762, 195])` to focus the field, then `computer(action: "type", text: "...")` to type the note directly. This reliably populates the field and updates the 0/300 counter. Works even when DOM queries fail.

---
*Last updated: 2026-03-17*

[2026-03-17] PRE-SEND CHECKLIST — CONNECTION NOTE CTA VIOLATION: On 2026-03-16 Monday run, all 4 connection notes sent to ID banking prospects included time slot CTAs in the note itself ("Free Wed 18 Mar or Mon 23 Mar, 2–4pm SGT?"). This violates Template A — connection notes must NEVER contain CTA with time slots. On future Monday runs, treat "If connection note: NO CTA with time slots" as a hard gate — refuse to add to the digest if this check fails. Discovered via sent invitations review on 2026-03-17.

[2026-03-16] TELEGRAM POLLING: Long-polling (timeout>0) getUpdates causes HTTP 409 Conflict when another task's polling session is active. Fix: use timeout=0 (short-poll) with a sleep loop instead. Avoids conflicts between daily and on-demand tasks sharing the same bot.

[2026-03-16] APPROVAL FLOW: Keith gave inline edits via Cowork chat ("Shorter", "use JKT instead", "I meant jakarta time", "Banks in Jakarta", "go") instead of Telegram swipe-replies. These are valid user instructions and should be incorporated. When Telegram polling times out, check if Keith provided approval/edits directly in the Cowork interface and proceed accordingly.

[2026-03-16] SALES NAV MESSAGE COMPOSE — JS FOCUS: To paste into the Sales Nav message compose textarea when clipboard paste doesn't work from coordinate click: use `document.querySelector('textarea').focus()` via javascript_tool FIRST, then `key cmd+v`. The textarea has no placeholder attr but exists as a standard TEXTAREA. The JS focus + paste method works reliably.

[2026-03-17] MESSAGING: Keith's approved connection note format: "[Category] in [region] have been/are already [social proof] — keen to connect and hear [Company]'s perspective." NEVER "a few [industry] leaders", NEVER "[Company] is on our radar/a natural fit", NEVER reference prospect's role.
[2026-03-17] MESSAGING: For Indonesia FSI banks: use "most of the major banks in Indonesia are already working with us on CMDB and IT infrastructure" as social proof opener (Keith's explicit instruction).
[2026-03-17] COMPANY: MIND ID = Mining Industry Indonesia (company ID 26607088 on Sales Nav). Full entity name "Mining Industry Indonesia". MINDID Trading Pte Ltd (ID 73829869) is the Singapore subsidiary — NOT the target. Only 2 IT contacts in Sales Nav IT function search: Andoko Wicaksono (Group Head IT & Digital, 3rd, 6mo new role) and Widiya Kumoro (Head ICT & Digitalization, 2nd, veteran). Keyword search "IT" at company level yields 10 results; only 2 are IT-relevant.

[2026-03-17] CONNECTION NOTE MODAL — MULTI-LINE TYPE ISSUE + JS FIX: Using `computer(action: "type", text: "...")` with newlines (\n) in the text DISMISSES the LinkedIn Send Invitation modal — the Enter keypress is interpreted as a form submission / close. OVERRIDE the 2026-03-16 entry for multi-line notes. FIX: Use javascript_tool to set textarea value directly: (1) get textarea ref via `document.querySelector('textarea')`, (2) use `HTMLTextAreaElement.prototype.value` setter via `Object.getOwnPropertyDescriptor`, (3) dispatch 'input' and 'change' events. This populates the field + updates char counter without sending any keystrokes. For SINGLE-LINE notes (no \n), the 2026-03-16 type approach still works fine.

[2026-03-17] SCHEDULED TASK CONSTRAINT: `create_scheduled_task` MCP tool throws "Cannot create scheduled tasks from within a scheduled task session" when called from inside a running scheduled task (e.g., on-demand-outreach task). EOD acceptance checks cannot be self-scheduled. Workaround: rely on daily-linkedin-prospecting (9am SGT Mon–Fri) to pick up same-day and next-day acceptances via its standard acceptance check flow. Document this in run-state-today.md so daily task knows to check on-demand rows (Source = "On-Demand", Stage = "A - Connection Sent") from the prior day's run.

[2026-03-17] "..." OVERFLOW MENU: Most reliable click method is `find("Open actions overflow menu")` → click by ref. Direct coordinate clicks on the "..." button sometimes miss if page has scrolled. Use ref-based click consistently for this element.

[2026-03-18] SALES NAV KEYWORD SEARCH — MULTI-WORD AND TRAP: Sales Nav's keyword search uses AND logic — searching "IT CIO technology infrastructure" returns 0 results because it requires ALL four words to appear. FIX: Do NOT put multiple role keywords in the keyword search box. Instead: (1) Set Company filter to the target account, (2) Use the "Function" filter → select "Information Technology", (3) Optionally use "Seniority Level" filter → Director, VP, CXO. This returns all IT function people at the company without keyword AND issues. If you must use keyword search, use ONE word only (e.g., "IT" or "infrastructure") — never multiple words. This is a recurring issue (Blue Bird Group, MIND ID both hit 0 results from multi-keyword search).

[2026-03-18] SALES NAV FUNCTION FILTER: The most reliable way to find IT decision-makers at a specific company is: Company filter → [account name], Function filter → "Information Technology", Seniority filter → Director/VP/CXO. This avoids the keyword AND trap entirely and consistently returns relevant results.

[2026-03-23] SINGAPORE VERTICAL OWNERSHIP: For SG prospects, Keith can ONLY prospect verticals assigned to keith.liew@freshworks.com in 2026 territory plan. Keith's verticals: Telco, FSI, Business Services, Government, Non-Profit, Software & Internet, Energy & Utilities, Travel/Leisure, Insurance, Agriculture & Mining, Media & Entertainment, Computers & Electronics. NOT Keith's (kaushik.sekar): Wholesale, Manufacturing, Retail, Consumer Services, Transportation, Education, Healthcare/Pharma, Real Estate. This restriction is SG only — Indonesia has no vertical limits. Check company industry on Sales Nav before adding to candidate list. Rule added to product-rules.md and both search phase files.

[2026-03-23] REPLY CLASSIFICATION — TIMING ≠ OBJECTION: If a prospect replies about scheduling, dates, or availability (e.g. "how about next week?", "Thursday works", "free after 3pm"), this is NOT a TIMING objection — it's an agreement to meet. Draft the reply immediately (check Keith's calendar, prepare a slot) but still present it to Keith for confirmation before sending. Only non-timing replies go through the full Keith-decides flow with classification.

[2026-03-23] HARD RULE — ALWAYS CONFIRM BEFORE SEND: NEVER auto-send a LinkedIn message after Keith suggests an edit or after drafting. The flow is: draft → pre-send checklist → present final message to Keith → wait for explicit "yes" / "send it" / "go" → only then click Send. This applies to ALL message types including timing replies. If Keith edits, show the revised version and wait again. Updated in: messaging-framework.md (new section), linkedin-execution.md, phase-0a-follow-up-check.md.

[2026-03-23] CTA TONE — NO BOT LANGUAGE: Meeting CTAs must sound like a person texting, not a calendar scheduler. BANNED: "Would [Day] work for a quick 20 mins?", "Happy to spend 20 mins exploring", "work best for you?", "which works?". USE INSTEAD: "perhaps we can speak [Day], [time]?", "free [Day] for a chat?", "worth comparing notes? free [Day], [time]?". Lowercase openers, one casual line. Read CTA out loud — if it sounds like a bot, rewrite.

[2026-03-23] OBJECTION REPLY — MUST SET NEXT ACTION DATE: After sending an objection reply (Template G), the tracker update MUST include Next Action Date → today + 3 days. Without this, the prospect falls out of the follow-up chain entirely — the due_followup_list check requires Next Action Date ≤ today. Saleem Mohammed (M1) was missed for 7 days because this was blank. Both daily and on-demand tasks updated. Also added fallback: empty Next Action Date + 3d since Last Touched = treat as overdue.

[2026-03-23] OBJECTION FOLLOW-UP TIMING: Changed from 7 days to 3 days. After objection reply sent: 3d → follow-up (break-up text), 3 more days → Cycle Complete. Day 14 in main sequence is also a break-up text. Two end states: Appointment Set or Cycle Complete. Both daily and on-demand tasks updated. Messaging framework updated with new Stage E "Objection Follow-up Sent".

[2026-03-23] COUNTER-PROPOSAL PHRASING: When counter-proposing a different date than what the prospect suggested, NEVER say "[your date] works" — it implies you're agreeing to their date. Use "What about [date]?" or "How about [date]?" instead. Example: prospect says "25 Mar?" → reply "What about 26 Mar, 3pm JKT?" NOT "26 Mar works".

[2026-03-23] ACCEPTANCE CHECK — USE PER-PROFILE METHOD, NOT SENT INVITATIONS PAGE: The sent invitations page (/mynetwork/invitation-manager/sent/) only shows ~10 items per page and requires multiple "Load More" clicks to see all pending invitations. When there are 30+ pending, the daily task frequently misses prospects because it doesn't paginate far enough. This caused 12 prospects to stay stuck at "A - Connection Sent" for 6-11 days without being nudged or marked No Response. FIX: Visit each prospect's LinkedIn profile directly and check the degree badge (1st = accepted, 2nd/3rd = still pending). Slower per-prospect but 100% reliable. Both daily and on-demand tasks updated. Also added: process oldest prospects FIRST (sorted by Last Touched ascending) so overdue ones are never deprioritized.

[2026-03-23] STALE PROSPECT ALERT: Before processing any follow-up stage, scan all active prospects for stale entries (Next Action Date 2+ days past due, or empty Next Action Date with Last Touched 3+ days ago). If any found, send an immediate Telegram alert listing them. This catches automation failures early instead of letting prospects sit unprocessed for days. Added to follow-up-sequence.md as mandatory pre-check.

[2026-03-23] END STATE NAMING CONSISTENCY: The only valid terminal stages are: "Appointment Set", "Cycle Complete", "No Response", and "Meeting Booked". Removed all references to "X - Completed" from phase-0a-follow-up-check.md. The messaging-framework.md stage table had a duplicate "Day 14 Sent" entry (one for main sequence, one for objection break-up) — clarified that "E - Objection Follow-up Sent" is the correct stage for post-objection break-up texts, not "Day 14 Sent".

[2026-03-19] CHROME CONNECTION — TAB GROUP REQUIRED: Chrome can be open with the Claude in Chrome extension active, but `tabs_context_mcp` still reports "not connected" if no MCP tab group exists for the current session. FIX: Always call `tabs_context_mcp` with `createIfEmpty: true`. This creates a tab group if one doesn't exist, resolving the false "not connected" state. Without this, the task aborts unnecessarily even though Chrome is ready. Both daily and on-demand tasks updated to use `createIfEmpty: true` + retry logic.

[2026-03-23] CHINESE NAME CONVENTION — USE FULL GIVEN NAME (TWO WORDS), NOT JUST FIRST WORD
For Chinese names, the given name is the first TWO words (e.g. "Teck Guan" from "Teck Guan Yeo"). Never truncate to just the first word ("Teck") — it sounds wrong and signals you didn't bother to learn their name. The surname is the LAST word. Exception: anglicised single English first names like "Jason Chin" — use "Jason" as normal.

[2026-04-07] REPLY OWNERSHIP REINFORCEMENT — NEVER CLASSIFY OR UPDATE TRACKER ON PROSPECT REPLIES WITHOUT KEITH'S EXPLICIT INSTRUCTION
When a prospect replies, the agent: (1) copies the exact reply text, (2) shows it to Keith, (3) waits for Keith's classification and instructions. The agent does NOT classify the reply (positive, negative, objection, timing), does NOT update the tracker stage, and does NOT draft a response without Keith telling it what to do. This applies to ALL reply types — including replies to re-engage messages. Violation on 2026-03-23: agent misinterpreted Keith's "no response" comment as an instruction about Arjun Karnik and updated tracker without authorisation. Must never repeat.

[2026-04-07] SECOND-ROUND OBJECTION REPLIES — ALWAYS ESCALATE TO KEITH
When a prospect repeats or escalates the same objection after a re-engage (Template I), this is NOT covered by Template G. Do NOT auto-draft a response. Show Keith the reply, wait for his crafted response. Keith's approach for repeated BUDGET-PRIORITY: hard proof points (named client savings, unnamed regional references, volume of migrations). This pattern requires Keith's direct input every time.

[2026-04-07] OPERATIONAL GAP — MONDAY SESSION FAILURE CASCADES TO TUESDAY FOLLOW-UPS: When the Monday daily session fails mid-run (e.g. LinkedIn session expiry + approval still pending overnight), Tuesday follow-ups that fall due the next morning are skipped with no fallback. Existing recovery docs (2026-03-17 constraint entry) cover acceptance check recovery via the next 9am run, but NOT mid-cycle Day 14 or Day 7 deadlines. FIX: If the daily session run-state is >18h old and still in "awaiting approval" status, the next-day 9am run should (1) action all follow-ups due today/yesterday independently of the pending digest, then (2) re-present Monday's pending shortlist to Keith for fresh approval. Do NOT wait for the stuck session to receive approval before actioning overdue follow-ups.

[2026-04-08] ON-DEMAND STEP 3 TRACKER UPDATE GAP: When on-demand Step 3 "follow-up check" is completed but the run is paused at Step 4 (awaiting Keith's account reply), the summary "no messaging actions due today" refers only to LinkedIn outreach actions — NOT to tracker stage transitions. Day 14 → Cycle Complete transitions are tracker WRITES (not LinkedIn sends) and must be executed in Step 3 regardless of whether Step 4 proceeds. FIX: On-demand Step 3 must explicitly include: (1) scan for Day 14 Sent prospects with NAD ≤ today and no reply → update tracker to Cycle Complete, (2) scan for A - Connection Sent prospects 7+ days old with no acceptance → flag for nudge or No Response decision. These tracker updates do NOT require Keith's approval and must NOT be deferred to a later step.

[2026-04-09] AUDIT: Daily task also missed Day 14 → Cycle Complete transitions for 3 prospects (Mohan Kumar Row 8, Prem Pal Gangwar Row 14, Bishanda Alwis Row 24) — NAD was 8 Apr, not transitioned on Apr 8 (on-demand gap) OR Apr 9 (daily task gap). This confirms the tracker-write gap applies to BOTH tasks. FIX: The daily task's follow-up sequence must scan for D - Day 14 Sent prospects with NAD ≤ today and no reply → write Z - Cycle Complete to tracker immediately, before processing any other follow-ups. No Telegram approval needed for this transition. | Additional: Telegram approval polling for draft messages must run the full 60-minute window per telegram-rules.md — Apr 9 daily task stopped at ~35 min for Teck Guan Day 7 (violation D1).

[2026-04-09] AUDIT: F2 — 12 prospects (rows 30–36, 40–44) have "[DATE ONLY: YYYY-MM-DD] — message text needed" placeholder in Connection Request column instead of the actual approved note text. This happens during post-session tracker recovery when the verbatim note text is not available. FIX: Connection Request column must always contain the verbatim approved note. If text is unavailable at write time, retrieve it from LinkedIn sent invitations before writing the row. Never write a date-only placeholder — write the actual text or leave blank with a recovery flag in Notes.

[2026-04-09] AUDIT: F4 — Row 12 (Jason Chin / Keppel) Approval Status contains "APPROVED (Not actioned — see notes)" — non-standard value. Valid values are exactly: "Approved", "Pending", "Skipped". Notes and context belong in the Notes column only. Approval Status must contain only the status word.
