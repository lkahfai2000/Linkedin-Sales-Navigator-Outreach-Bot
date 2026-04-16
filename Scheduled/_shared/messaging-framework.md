---
description: Complete message drafting system — WHY YOU/WHY NOW framework, Cialdini's 6 influence principles, ASEAN cultural rules, message templates A–H (connection note, Day 3/7/14, InMail, re-approach, objection/challenge reply, positive reply), tone rules, regional use cases, and the mandatory pre-send checklist. Read by Phase 4 in both tasks before drafting any message.
---

## ⚠️ MODEL REQUIREMENT — USE OPUS 4.6 FOR ALL DRAFTING

**When drafting ANY outreach message (Templates A–H), use `claude-opus-4-6`.** This is a hard requirement — Opus produces better tone calibration for ASEAN cultural nuance, casual peer-to-peer voice, and avoids the corporate/salesy patterns that lower models tend to default to.

---

## EFFECTIVENESS CHECK — READ LEARNINGS FIRST

Before drafting any message, check the LEARNINGS.md file in your task's directory for the `### Patterns Detected` section. If patterns exist for the prospect's industry, title level, or country, **prefer the hook type and Cialdini principle that performed best** according to logged data.

If no patterns exist yet (fewer than 30 outcomes per stage), use the default framework below.

---

## MESSAGE FRAMEWORK — "WHY YOU, WHY NOW" + CIALDINI INFLUENCE LAYER

Every message must answer two questions the prospect unconsciously asks:
- **WHY YOU**: Why are you reaching out to me specifically? (reference their role, company context, or a specific signal)
- **WHY NOW**: Why is this relevant right now? (new role, company initiative, industry trend, recent post, ServiceNow renewal cycle)

Tone: casual, short, peer-to-peer. Read like it came from a person, not a marketing team. No buzzwords. No "I hope this finds you well."

**Cialdini influence layer — apply subtly, 1–2 principles per message max:**

- **Reciprocity** — Lead with a genuine observation or relevant insight that benefits them. Give before you ask. Never open by implying their situation is a problem. *(Connection note, Day 7)*
- **Liking** — Show real research. Mirror their language or company context. Be a peer, not a vendor. *(All stages)*
- **Social Proof** — Lead with what the sector/category is doing ("[category] in [region] have been rethinking X"). Use the category directly — never "a few [industry] leaders." Especially powerful in ASEAN. *(Connection note, Day 3, Day 7)*
- **Authority** — Drop one specific, credible data point ("cut MTTR by 40%", "reduced open ticket backlog by 30%"). Not vague claims. *(Day 3)*
- **Scarcity** — Offer exactly two named time slots. Never "let me know when you're free." *(Day 3 CTA, Day 14)*
- **Commitment & Consistency** — Ask for a small first step (20 min, not a full demo). Echo back their own stated company direction. *(Day 3 CTA, Day 7, Day 14)*

---

## ASEAN CULTURAL RULES — NON-NEGOTIABLE

Do NOT open any message by pointing out that someone's job is hard, their situation is challenging, or that they have a problem. This causes defensiveness in SG and ID. Lead with social proof or a positive observation. Let the prospect recognise the relevance themselves.

**Indonesian prospects** — Male: **"Pak [First Name]"**, Female: **"Bu [First Name]"**. When gender unclear, use first name only. Apply at every stage.
**Singaporean prospects** — first name only, no honorifics.

**Chinese/Asian name rule — CRITICAL:**
For Chinese names (and most Asian two-word given names), the given name is the **first TWO words**, not just the first word. The family name (surname) is the LAST word.
- Full name: **Teck Guan Yeo** → Given name = "Teck Guan", Surname = "Yeo"
- Address as: **"Teck Guan"** — NEVER just "Teck" (that's like calling someone half their name)
- Same applies to: **Wei Ming Tan** → "Wei Ming", **Shu Ling Ong** → "Shu Ling"
- If unsure whether it's a Chinese two-word given name or a Western first-middle-last, check their LinkedIn profile for clues (Chinese characters, location SG/MY/ID-Chinese).
- **Exception:** Some Chinese names are anglicised with a single English first name (e.g. "Jason Chin", "Sharon Lee") — use "Jason" / "Sharon" as normal.
- **Indonesian-Chinese names** may follow either convention — check the profile.

**Relationship before pitch.** Connection note = purely to connect. Day 3 = introduce relevance softly. Product names only from Day 3 onwards, and even then just "Freshservice" or "Device42" — not a full pitch.

**Holiday greetings — ASEAN cultural touch:**
When a prospect's country has a public holiday on or around the day of outreach, weave a short casual greeting INTO the message. Check the prospect's country, not Keith's.
- **Singapore** → English, natural. "Happy Deepavali!" / "Happy CNY!" / "Hope you had a good long weekend!"
- **Indonesia** → Bahasa Indonesia, short and warm. "Selamat Idul Fitri!" / "Selamat Natal!" / "Selamat Hari Kemerdekaan!"
- Just a few words — like how you'd greet a colleague. NOT "Wishing you and your family a blessed and joyful..." — that's a greeting card, not a DM.
- Major holidays only (Eid, CNY, Christmas, Deepavali, Nyepi, National Day). Skip obscure ones.
- **On Day 7+ or Day 14**: the holiday greeting IS the message. Don't re-pitch. Just greet + suggest a time after the holiday. Example:
  ```
  Pak Andi,
  Selamat Idul Fitri! Perhaps we can speak after your holiday — Thu 26 Mar or Mon 30 Mar, 1–3pm JKT?
  Keith, Freshworks.
  ```
  That's it. No product, no social proof, no "curious about X." By Day 7+ they already know the context.

**Timezone in CTA — match the prospect's country:**
- **SGT = UTC+8. JKT/WIB = UTC+7.** JKT is 1 hour behind SGT.
- **Indonesian prospects** → write the CTA in **JKT**. Convert Keith's slot: 2–4pm SGT = **1–3pm JKT**. So write "1–3pm JKT" (or offer "2–4pm JKT" which = 3–5pm SGT for Keith — either works, just convert correctly).
- **Singaporean prospects** → write "2–4pm SGT" as-is.
- **Calendar invite**: Set to SGT (Keith's calendar). Note both timezones in the invite description so the prospect sees their local time.

---

## Regional peer references (rotate by industry):

Use these as casual social proof — NOT as a pitch. Frame as "what peers are doing", not "what we did for them." Never sound like a case study.

- **SG Logistics/Manufacturing**: "logistics and manufacturing teams in SG have been standardising IT ops across SEA depots"
- **SG FSI**: "FSI banks in SG have been rethinking CMDB visibility for audit and incident response"
- **ID Manufacturing/Pharma**: "manufacturing groups in Indonesia have been structuring ITSM across business units"
- **ID Conglomerates**: "conglomerates in Indonesia have been investing in IT asset management across their subsidiaries"
- **Hospitality/Retail**: "integrated resort and retail operators in SG have been consolidating guest-facing and back-end IT ops"
- Keep vague if no specific reference — do NOT fabricate customer names
- ❌ NEVER: "similar to how we helped [Company]" — this is a sales pitch, not peer social proof

---

## CANONICAL SEQUENCE STAGES — Tracker Column Values

These are the ONLY valid values for the "Sequence Stage" column in the tracker. Both tasks must use these exact strings:

| Stage code | Meaning | Next action |
|---|---|---|
| `A - Connection Sent` | Connection request sent, awaiting acceptance | Check for acceptance daily |
| `Nudge Sent` or `B - Nudge InMail Sent` | Non-acceptor nudge sent (InMail or message) | Wait 7 days, then mark No Response |
| `B - Follow-up Day 3` or `Day 3 Sent` | Day 3 message sent after acceptance | Check for reply; if none, send Day 7 at next action date |
| `Day 7 Sent` | Day 7 message sent | Check for reply; if none, send Day 14 at next action date |
| `Day 14 Sent` | Day 14 break-up text sent (main sequence final message) | Check for reply; if none after 7+ days, mark Cycle Complete |
| `Replied` | Prospect replied — awaiting Keith's instructions | Keith decides next step |
| `Replied - Scheduling` | Prospect agreed to meet, negotiating timing | Check calendar, reply with slot, wait for email. Act immediately — no Keith approval needed. |
| `D - Objection Reply Sent` | Template G reply sent after prospect objected | Check for reply; if none after 3 days, send break-up text |
| `E - Objection Follow-up Sent` | Break-up text sent after objection reply (uses Template D tone) | If no reply after 3 more days, mark Cycle Complete |
| `F - Re-engage Sent` | Template I re-engage sent to prospect who went silent after objection reply | Check for reply; if none after 14 days, mark X - Closed |
| `Meeting Booked` | Meeting confirmed and calendar invite sent | No automated follow-up |
| `No Response` | Non-acceptor after 7+ days | Cycle ends |
| `Appointment Set` | Appointment scheduled with prospect | Cycle ends |
| `Cycle Complete` | Full sequence completed with no reply, or dropped by Keith | Re-engage candidate if silent after objection (7+ days later) |
| `X - Closed` | Permanently closed — no further outreach | Cycle ends permanently |

⚠️ When updating the tracker, use these exact strings. Do NOT invent new stage names.

---

## (A) Connection Request Note (≤ 300 chars — LinkedIn hard limit)

### ⚠️ PURPOSE: CONNECT ONLY. NOT TO GET A MEETING.

This is purely to get the person to accept the connection. That's it. No pitch. No product. No meeting hint. No "let's chat." No "would love to discuss." The ONLY goal is a connection acceptance. Everything else happens later in the sequence.

### Structure — ONE SENTENCE + sign-off. That's it.

One sentence that does two things:
1. **Social proof** — what the category/sector is doing (not "a few leaders", just name the category directly)
2. **Soft connect ask** — "keen to connect" or "keen to exchange notes"

Then sign off. Done.

### ❌ BANNED in connection notes:
- "a few [industry] IT leaders" / "a few [industry] leaders"
- "Worth connecting." / "[Company] is on our radar" / "[Company] is a natural fit"
- Any reference to the prospect's role or title
- Any product names (Freshservice, Device42, ITSM, CMDB)
- Any meeting language ("chat", "discuss", "explore", "call", "catch up", "20 mins", time slots)
- Any question marks — don't ask them anything. Just state + connect ask.

### ✅ DEFAULT template (daily task + on-demand without context):
```
Hi [Name], [category] in [region] have been [social proof topic] — keen to connect.

Keith, Freshworks.
```

### ✅ ON-DEMAND with Keith's context:
When Keith provides specific account context (e.g. "run outreach for SATS — just met their VP Infra" or "target Adaro — they're evaluating CMDB tools"), the connection note can reference that context. **Still one sentence. Still no meeting language. Still no product names.** Just weave the context in naturally.

```
Hi [Name], heard [Company] has been [Keith's context] — keen to connect.

Keith, Freshworks.
```

Example — Keith said "SATS — recent meeting with VP Infra, they're modernising ops":
```
Hi Darren, heard SATS has been modernising IT ops — keen to connect.

Keith, Freshworks.
```

Example — Keith said "Adaro — evaluating asset discovery tools":
```
Pak Rizal, heard Adaro has been looking at IT asset discovery — keen to connect.

Keith, Freshworks.
```

**Rule:** If Keith gives context → use it. If Keith doesn't give context → use the default social proof template. Never invent context Keith didn't provide.

### ✅ Default examples (no context):
```
Hi Bishanda, banks in SG have been rethinking IT asset visibility — keen to connect.

Keith, Freshworks.
```
```
Bu Hana, FSI banks in Indonesia have been rethinking CMDB visibility — keen to connect and exchange notes.

Keith, Freshworks.
```
```
Bu Widiya, conglomerates in Indonesia have been investing in IT infrastructure mapping — keen to connect.

Keith, Freshworks.
```

Target: under 220 chars. Hard cap: 300. **If it's more than one sentence before the sign-off, it's too long.**

---

## (B) First Message After Acceptance — Day 3

**Keep it short. 2–3 sentences max.** This is a DM, not an email. Read like a quick note from a peer, not a sales pitch.

Structure:
- **Sentence 1 (WHY YOU/WHY NOW):** One line — something specific about them or their company right now. No "thanks for connecting." No recap of why you reached out. Just go.
- **Sentence 2 (SOCIAL PROOF — optional):** Only if it fits naturally. One line about what peers are doing. Skip if it makes the message longer than 3 sentences.
- **Sentence 3 (CTA):** Two specific dates + time. That's it.
- Sign off: "Keith, Freshworks."

Example (daily — SG prospect):
```
[Name], saw [Company] has been [specific thing] — [industry] teams in SG have been exploring similar.

perhaps we can speak [Day 1] or [Day 2], 2–4pm SGT?

Keith, Freshworks.
```

Example (daily — ID prospect):
```
Pak [Name], saw [Company] has been [specific thing] — [industry] companies in Indonesia have been looking at this too.

perhaps we can speak [Day 1] or [Day 2], 1–3pm JKT?

Keith, Freshworks.
```

Example (on-demand — even shorter):
```
[Name], [one sharp line about their company/context].

free [Day 1] or [Day 2], 2–4pm [SGT/JKT] for a chat?

Keith, Freshworks.
```

⚠️ **Rules:**
- MUST name two specific dates + time window. Never "let me know when you're free."
- No "thanks for connecting/accepting." No filler openers. Straight in.
- If it reads like an email, it's too long. Cut it.
- Target: ≤ 3 sentences before sign-off.

---

## (C) Day 7 message

**Used by both daily and on-demand tasks — same template.** This is a nudge, not a new pitch. Keep it lighter than Day 3.

Structure — 2 sentences max + sign-off:
- **Sentence 1:** A fresh angle — something new about their company, industry, or a post they made. NOT a rehash of Day 3.
- **Sentence 2:** One casual question or soft CTA. No hard slot push — just reopen the door.
- Sign off.

Example:
```
[Name], noticed [Company] just [fresh signal]. Curious if [relevant question tied to what you do]?

Keith, Freshworks.
```

⚠️ **Rules:**
- Do NOT repeat the Day 3 pitch. Find something new.
- No "just following up" / "circling back" / "wanted to check in." These are death sentences.
- No "pain angle" framing — keep it positive/curious.
- If you can't find a fresh signal, use a relevant industry stat or trend.
- Target: ≤ 2 sentences before sign-off.

---

## (D) Day 14 message — break-up text (last touch)

**Day 14 is a break-up text. Keep it short, graceful, zero pressure. This is the last message.** No recap. No re-pitch. Just a clean, low-pressure close.

Structure — 3 parts + sign-off:
- **Sentence 1 (SOFT OPT-OUT):** One line — give them a clean exit. "If now isn't the right time, I completely understand." No guilt. No "I've tried reaching out multiple times."
- **Sentence 2 (PEER REFERENCE + VALUE):** One concrete peer reference — what similar companies achieved with Freshworks. Keep it to one line. This is the last hook.
- **Sentence 3 (LOW-COMMITMENT CTA):** Ask for a 15-min chat with 2 slots. Frame it as quick and casual.
- Sign off.

Example (SG):
```
[Name], wanted to check in one last time — if now isn't the right time to explore this, I completely understand.

companies like [Peer 1] and [Peer 2] have used Freshworks to [specific outcome, e.g. "consolidate their CX stack and cut resolution times significantly"].

would love to quickly explore whether something similar makes sense for [Company] — open to a 15-min chat [Day 1] or [Day 2], 2–4pm SGT?

Keith, Freshworks.
```

Example (ID):
```
Pak [Name], wanted to check in one last time — if now isn't the right time, I completely understand.

[industry] companies like [Peer 1] and [Peer 2] have used Freshworks to [specific outcome].

would love to quickly explore whether something similar makes sense for [Company] — open to a 15-min chat [Day 1] or [Day 2], 1–3pm JKT?

Keith, Freshworks.
```

⚠️ **Rules:**
- Do NOT recap previous messages or why you reached out. They know.
- No "following up" / "just checking" / "wanted to circle back."
- The soft opt-out ("I completely understand") is KEY — it gives them a graceful exit and reduces resistance.
- The peer reference must be CONCRETE — real companies in their sector/region. Use the Regional Peer References list below.
- Keep it warm and zero-pressure. This is the graceful exit or the last-chance open.
- Target: ≤ 3 short sentences before sign-off. If it reads like an email, it's too long.

---

## (E) InMail — for High Priority non-acceptors (7+ days)

**InMails have higher open rates but lower tolerance for length.** Treat it like a cold DM — get in, make the point, get out.

Structure — 2–3 sentences max + sign-off:
- **Sentence 1 (WHY YOU/WHY NOW):** One line — why them, why now. Do NOT mention the connection request. Treat this as a fresh first touch.
- **Sentence 2 (SOCIAL PROOF):** One line about peers — optional, only if it adds value.
- **Sentence 3 (SOFT CTA):** Two slots. Frame as casual/optional.
- Sign off.

Example (SG):
```
[Name], [industry] teams in SG have been rethinking [relevant topic] — [Company]'s [specific context] stood out.

perhaps we can speak [Day 1] or [Day 2], 2–4pm SGT?

Keith, Freshworks.
```

Example (ID):
```
Pak [Name], [industry] companies in Indonesia have been rethinking [relevant topic] — [Company]'s [specific context] stood out.

perhaps we can speak [Day 1] or [Day 2], 1–3pm JKT?

Keith, Freshworks.
```

⚠️ **Rules:**
- Do NOT open with "I sent you a connection request" or "We're not yet connected." Needy.
- Treat it as if the connection request never happened. Fresh angle.
- Use JKT for Indonesian prospects, SGT for Singaporean.
- Target: ≤ 3 sentences before sign-off.

---

## (F) Re-Approach Messages — Previously Contacted Prospects

Use these variants when `re_approach = true` (prospect had a prior cycle that ended in Completed/No-Response/Dropped). The key difference: acknowledge the prior interaction subtly without being needy.

### Re-Approach Connection Note (if previously disconnected or expired invite)

Structure — 2 short lines (same as Template A, but with fresh angle):
- Line 1: Fresh angle — reference something NEW about their company since last contact (funding, acquisition, new initiative, role change). Do NOT reference the old conversation.
- Line 2: "keen to reconnect and hear [Company]'s perspective" + sign-off.

Example:
```
Hi [Name], saw [Company] just [new event/initiative] — keen to reconnect and hear how you're approaching it.

Keith, Freshworks.
```

⚠️ Same banned phrases as Template A apply: no "Worth reconnecting." / no "on our radar" / no "a few [industry] leaders".

### Re-Approach Day 3 Message (if they accept the new request)

Structure — 2–3 paragraphs:
- Para 1: Acknowledge the reconnection briefly ("Good to be back in touch.") + immediately pivot to the NEW angle. Do NOT say "I reached out before" or reference the old conversation explicitly.
- Para 2: WHY NOW with a different hook, use case, or data point from the original outreach. Check their LEARNINGS.md entry — if a specific Cialdini principle or hook type failed last time, use a different one.
- Para 3: Hard CTA — two specific time slots.

⚠️ **Re-approach rules:**
- NEVER reference the old unanswered messages ("I messaged you a few months ago…")
- NEVER guilt-trip ("Just circling back…", "Following up from…")
- Use a completely different WHY NOW trigger from the original outreach
- If the original used Social Proof, try Authority or Reciprocity this time
- If their title or company changed since last contact, treat it almost like a fresh outreach

---

## (G) Objection & Challenge Replies — When a Prospect Pushes Back

Use this template when a prospect replies with an objection, challenge, or hesitation. Common signals: "we already have X", "not the right time", "we're locked in with [vendor]", "not my area", "too busy", "send me an email instead", or any reply that isn't a clear YES or a hard NO.

⚠️ **CRITICAL: These replies are NOT negative. They are engagement.** A prospect who replies — even to object — is more engaged than one who ignores you. Treat every objection as an opening.

⚠️ **OUTREACH vs SALES CALL — DIFFERENT GAME.** This is outreach objection handling. The goal is **just to say enough to get a meeting** — not to sell, not to address every concern, not to walk through numbers. Keep it tight. Let the meeting do the heavy lifting. If you find yourself writing more than 4 sentences, you're over-selling. The prospect doesn't need to be convinced in a LinkedIn message — they just need enough reason to take 20 minutes.

### Step 1 — Classify the reply type

Before drafting, read the reply carefully and classify:

| Reply type | Signal | Example |
|---|---|---|
| **Vendor lock-in** | They have a competing tool | "We use ServiceNow" / "We're on BMC" |
| **Timing objection** | Not now, maybe later | "Not the right time" / "We just renewed" |
| **Authority redirect** | Wrong person | "Not my area" / "You should talk to [Name]" |
| **Busy/brush-off** | Low effort push-back | "Too busy" / "Send me an email" |
| **Budget/priority** | Cost or priority concern | "No budget" / "Not a priority right now" |
| **Curiosity with hesitation** | Interested but not committed | "What does Freshworks do exactly?" / "How is this different?" |

### Step 2 — Draft using the 3-part structure

**Para 1 — ACKNOWLEDGE & THANK** (1–2 sentences)
Thank them for taking the time to reply. Validate their position — never dismiss or argue. Mirror their language.

Examples:
- "Appreciate the candour, [Name]."
- "Pak [Name], thanks for sharing that — makes sense."
- "Fair point — and thanks for the reply."

⚠️ NEVER: "I understand your concern", "That's a common objection", "I hear that a lot". These sound scripted.

**Para 2 — SOCIAL PROOF PIVOT** (1–2 sentences MAX)
Say just enough to plant the seed — then stop. The goal is to give them one reason to be curious, not to address the objection in detail. Use Cialdini's **Social Proof** as the primary principle. Reference what peers are doing. Don't over-explain, don't walk through numbers, don't pitch.

Structure by objection type:

- **Vendor lock-in**: "[Industry] teams in [SG/ID] have actually been running [Freshservice/Device42] alongside [their vendor] — [specific use case]. Not a rip-and-replace conversation."
- **Timing**: "Totally get it. [Industry] teams I've spoken to recently had the same timeline — they found value in just benchmarking before their next renewal window."
- **Authority redirect**: "Thanks for pointing me in the right direction. Would it be alright if I mentioned you connected us?"
- **Busy/brush-off**: "No worries at all. Just so you have context — [one sharp line on what peers are doing]."
- **Budget/priority**: "[Metric] is actually why a lot of your [industry] peers in the region choose us — [one phrase: significant savings on TCO / efficiency gains / etc]. And [acknowledge their specific use case sounds like a fit]."
- **Curiosity with hesitation**: Answer their question in ONE sentence, then immediately pivot to a peer example.

**Para 3 — SOFT MEETING ASK** (1 sentence)
Frame as explore/compare, not a demo or pitch. Two specific slots. Ask which works best. Keep it casual and short.

Examples:
- "perhaps we can speak [Day 1] or [Day 2], 2–4pm [SGT/JKT]?"
- "worth comparing notes? free [Day 1] or [Day 2], 2–4pm [SGT/JKT]?"
- "free [Day 1] or [Day 2], 2–4pm [SGT/JKT] for a chat?"

Sign off: "Keith, Freshworks."

### Full example — Budget/priority reply (real, approved by Keith):

Prospect wrote: *"Freshworks is not a cheap solution for our workloads... Consider no opportunity if your solution less than 3/4 the cost of ServiceNow... Otherwise no need to waste time"*

```
Appreciate the candour, Saleem.

TCO is actually why a lot of your telco peers in the region choose us — significant savings on total cost of ownership. And the use case you mentioned sounds like an easy fit.

perhaps we can speak Wed 18 Mar or Mon 23 Mar, 2–4pm SGT?

Keith, Freshworks.
```

**Why this works:** Acknowledges without arguing. One line of social proof (peer TCO). Validates their use case. Soft explore CTA with two slots. Total: 4 sentences. Let the meeting do the heavy lifting.

### Full example — Vendor lock-in reply:

Prospect wrote: *"We're already on ServiceNow, so probably not relevant."*

```
Appreciate the reply, [Name] — makes sense, ServiceNow is well established.

Logistics teams in SG have actually been running Freshservice alongside ServiceNow for specific use cases — particularly around asset discovery and CMDB. Not a rip-and-replace conversation at all.

worth comparing notes? free [Day 1] or [Day 2], 2–4pm [SGT/JKT]?

Keith, Freshworks.
```

### Objection reply rules:
- Target length: ≤ 4 sentences total. Shorter than a Day 3 message. If it feels long, cut it.
- **This is outreach, not a sales call.** Say just enough to get 20 minutes. Don't address every concern. Don't walk through numbers. Don't pitch features. The meeting does the heavy lifting.
- Primary Cialdini: **Social Proof** (always). Secondary: **Authority** (data point) or **Commitment** (small first step).
- NEVER argue, counter, or dismiss their objection. Validate first, pivot second.
- NEVER pitch products in the acknowledgement paragraph.
- NEVER use defensive words: "but", "however", "actually" (opening a sentence), "to be fair", "with all due respect", "funnily enough".
- For **Authority redirect** — if they name a specific person, ask permission to mention the connection. Then pivot to new outreach for that person (flag in tracker).
- ASEAN cultural rules still apply — no pain language, proper honorifics, no dismissive phrases.

### (G2) Second-Round Objection: Prospect Does Own Research + Asks for Pricing

**Trigger:** Prospect who previously objected on cost does their own research (e.g. Googles pricing, sends screenshots), then comes back asking for specific pricing or discounts. This is a POSITIVE signal — they're now engaged and self-qualifying.

**Structure — 5-part proof-point reply:**

1. **Greeting on own line** — "Hi [Name]," (always its own paragraph)
2. **Acknowledge their research** — Thank them for looking into it. Reference that their own findings confirm Freshworks is cheaper.
3. **Insider credibility** — Share relevant personal experience (e.g. "I used to work at ServiceNow, so I know their pricing well"). Then break down the competitor's pricing structure in plain terms — fulfillers (agents), business users (approvers), per-CI charges, etc.
4. **Freshworks differentiation on pricing** — What we DON'T charge for (e.g. approvers). What costs significantly less (e.g. discovery/CMDB SKU). Enterprise savings proof point (e.g. "50% savings on licenses alone"). Mention discretionary discounts for strategic enterprise partnerships.
5. **Soft meeting CTA** — Offer a specific time (e.g. "I have time this Friday before lunch") for a quick 20-min chat to walk through the numbers.

**Sign-off:** "Keith, Freshworks."

**Key rules for this pattern:**
- Do NOT share exact pricing — always steer toward a discovery call
- DO use concrete proof points (50% savings, 1/3 cost, named references where allowed)
- Keep it human and conversational — this is a peer sharing insider knowledge, not a pitch deck
- The prospect is now self-qualifying — match their energy, don't over-sell
- If they previously said "don't waste my time" and now came back, they're serious. Respect that.

**Full example — Saleem Mohammed / M1 (approved by Keith, 2026-04-07):**

```
Hi Saleem,

Appreciate you doing the research — as your own findings pointed out, Freshservice is the lighter, more cost-effective alternative to ServiceNow.

I actually used to work at ServiceNow, so I know their pricing well. They charge separately for fulfillers (agents) and business users (approvers) — typically $90 to $150 per user. ITOM/CMDB is priced per CI, which scales fast. We don't charge for approvers at all, and our discovery/CMDB SKU is significantly lower in comparison.

I can't share exact pricing without a proper discovery, but for our enterprise clients we consistently see at least 50% savings on licenses alone. We also offer discretionary discounts for strategic partnerships at the enterprise level.

I have some time this Friday before lunch if you're up for a quick 20-min chat to walk through the numbers properly?

Keith, Freshworks.
```

---

## (H) Positive Reply — Meeting Confirmation

Use when a prospect replies positively ("sure", "sounds good", "let's chat", shares availability, or discusses timing/scheduling). Move fast — don't over-talk it.

### ⚠️ TIMING REPLIES = AGREEMENT TO MEET — AT ANY STAGE

**If a prospect replies about timing, dates, or scheduling at ANY stage (Day 3, Day 7, Day 14, InMail, objection reply, ANY) — this is NOT an objection. They are agreeing to meet. All selling STOPS. No more product, no more social proof, no more hooks. You are now in booking mode.**

Do NOT classify it as TIMING objection. Do NOT wait for Keith's classification. Act immediately — reply as soon as you see it.

Examples of timing replies (all = positive, act now, regardless of which stage they're replying to):
- Agreeing: "Sure, when works?" / "Sounds good" / "Let's do it" / "I'm free after 3pm"
- Proposing a date: "How about next Thursday?" / "Tuesday or Wednesday works" / "Can we do sometime next week?"
- Counter-proposing (YOUR suggested time doesn't work for them): "That week is tight, how about the following week?" / "Can we do morning instead?" / "2pm doesn't work, 4pm?" / "I'm travelling that week, back on the 5th"
- Deferring (not refusing): "Not this week, maybe next?" / "After the holidays?" / "Sometime in April" / "Let me check my calendar"

**Counter-proposals are NOT rejections.** If the prospect says your suggested time doesn't work and offers an alternative, they are STILL agreeing to meet. Check Keith's calendar for their counter-proposed time and reply immediately.

**COUNTER-PROPOSAL PHRASING RULE:** When YOU are counter-proposing a different date/time than what the prospect suggested, NEVER say "[your date] works" — that implies you're agreeing to THEIR date. Instead use:
- "What about [date], [time]?" ✅
- "How about [date], [time]?" ✅
- "Would [date], [time] work?" ✅
- "[date] works" ❌ — this sounds like you're confirming their date, not suggesting a different one

Example: Prospect says "How about 25 Mar?" but 25th doesn't work. Reply: "What about 26 Mar, 3pm JKT?" NOT "26 Mar works — how about 3pm JKT?"

### Timing reply flow — ACT IMMEDIATELY, no Keith approval needed:

**Keith's reference example (holiday + timing):**
```
Pak Arifiandy,
Selamat Lebaran! Would Thu 26 or Fri 27 Mar, 3pm JKT work? Drop me your email and I'll send an invite.
Keith - Freshworks
```
No product. No social proof. No hooks. Just greet + slots + ask for email. This is the standard.

**Scenario 1: Prospect gives a specific date + time** (e.g. "Thursday 2pm works")
1. Check Keith's Google Calendar for that exact slot.
2. If free → reply: "Perfect, Thursday 2pm it is. Drop me your email and I'll send a calendar invite. Keith"
3. Trigger `_shared/meeting-booking.md`.

**Scenario 2: Prospect gives a date range but no time** (e.g. "next week works" / "free Tuesday or Wednesday")
1. Check Keith's Google Calendar for the nearest date in that range.
2. Find a free 2–4pm slot (prospect's local timezone).
3. Reply: "How about [nearest free day], [time] [SGT/JKT]? Drop me your email and I'll send an invite. Keith"
4. Wait for their confirmation → trigger `_shared/meeting-booking.md`.

**Scenario 3: Prospect says yes but no date** (e.g. "sure, let's chat" / "sounds good")
1. Offer 2 specific slots from Keith's calendar.
2. Reply: "Great — [Day 1] or [Day 2], 2–4pm [SGT/JKT] work? Drop me your email and I'll send an invite. Keith"

**Scenario 4: Prospect defers but not refusing** (e.g. "not this week, maybe next?" / "let me check")
1. Reply: "No rush — I'm around. Drop me a note when you've got a window. Keith"
2. Update tracker: Stage → "Replied - Scheduling", Next Action Date → today + 5 days.
3. Do NOT close the sequence.

### Standard positive reply (non-timing):

**Structure — 2 short paragraphs:**
- Para 1: Confirm enthusiasm briefly. "Great — looking forward to it."
- Para 2: Lock in logistics. Ask for their email to send calendar invite. Offer 2 slots if they haven't specified a time.

```
Great — looking forward to it.

Drop me your email and I'll send a calendar invite through. [Day 1] or [Day 2], 2–4pm [SGT/JKT] work?

Keith
```

Once they share email → trigger `_shared/meeting-booking.md`.

---

## Meeting confirmed — LinkedIn reply:
```
Done — calendar invite sent to [email] from keith.liew@freshworks.com. Looking forward to it.

Keith
```

---

## (I) Post-Cycle Re-engage — silent after objection reply

**This template is for prospects who raised a challenge/objection, received a reply addressing it, then went silent through the break-up text.** They didn't say "no" — they just stopped replying. This is a recoverable segment.

**Trigger criteria (ALL must be true):**
- Prospect was in Stage "D - Objection Reply Sent" or "E - Objection Follow-up Sent" before going to Cycle Complete
- The prospect went SILENT (not a hard "no" or "not interested" — just no reply)
- At least 7 days have passed since the last message (Cycle Complete date)
- Keith approves via Telegram before sending

**Tone:** Ultra low-commitment. Zero product, zero social proof, zero re-argument of their objection. Pure "is this even worth exploring together?" energy. Shorter than any other template.

Structure — 2 sentences max + sign-off:
- **Sentence 1 (ACKNOWLEDGE + RESPECT):** One line — acknowledge it's been a while, zero pressure, complete understanding if not a priority.
- **Sentence 2 (MICRO-COMMITMENT CTA):** Ask for just 20 min to explore if there's even a fit. "No prep needed on your end" — remove all friction. No specific dates (let them choose).
- Sign off.

Example (SG):
```
[Name], completely understand if this isn't a priority right now.

would it make sense to do a quick 20-min call just to see if there's even a fit worth exploring? no prep needed on your end.

Keith, Freshworks.
```

Example (ID):
```
Pak [Name], completely understand if this isn't a priority right now.

would it make sense to do a quick 20-min call just to see if there's even a fit worth exploring? no prep needed on your end.

Keith, Freshworks.
```

⚠️ **Rules:**
- Do NOT re-argue their objection. Do NOT mention price, TCO, peers, or product.
- Do NOT reference their original challenge. They remember — you don't need to remind them.
- No specific time slots — let them suggest. The ask is so small that adding dates feels pushy.
- "No prep needed" is critical — it removes the mental barrier of "I'd have to prepare for this."
- This is the ABSOLUTE LAST touch. If they don't reply → X - Closed. No more messages, ever.
- Target: ≤ 2 sentences before sign-off. If it's longer than the break-up text, it's too long.

**After sending:**
- Stage → "F - Re-engage Sent", Last Touched → today, Next Action Date → today + 14 days
- If reply → standard reply handling (Keith decides)
- If no reply after 14 days → Stage → "X - Closed", Notes → "Re-engage sent, no reply. Permanently closed [date]."

---

## Tone & length rules — ALL messages

- Target length: connection note ≤ 220 chars (hard cap 300). Day 3 ≤ 3 sentences. Day 7 ≤ 2 sentences. Day 14 ≤ 2 sentences. Re-engage ≤ 2 sentences. InMail ≤ 3 sentences. Objection reply ≤ 4 sentences.
- Contractions: "you're", "we've", "it's", "don't"
- Sentence fragments fine — "No pressure." "worth comparing notes?"
- Em-dashes (—) for rhythm. One idea per paragraph. Blank line between paragraphs.
- **Every paragraph must start with a capital letter.** Only exception: the opening line after the prospect's name (e.g. "Saleem, not sure where...") may use lowercase if it flows from the name. All subsequent paragraphs — capital first letter, no exceptions.
- **Greeting on its own line.** "Hi [Name]," must be its own paragraph, followed by a blank line, then the body. Never merge the greeting into the first body paragraph. This applies to ALL message types — replies, objection handling, re-engage, everything.
- No buzzwords: never "leverage", "synergies", "value proposition", "pain points", "solutions", "digital transformation journey"
- Never: "I hope this finds you well", "Thanks for connecting", "I came across your profile", "I'd love to explore"
- ❌ **GLOBAL BANNED PHRASES (Keith's corrections 2026-03-17):**
  - "a few [industry] IT leaders" / "a few [industry] leaders" / "a couple of [industry] IT leaders"
  - "Worth connecting." / "Worth reconnecting."
  - "[Company] is on our radar" / "[Company] is a natural fit"
  - "just following up" / "circling back" / "wanted to check in"
  - Any reference to the prospect's role/title in connection notes
  - "similar to how we helped [Company]" — use "[category] in [region] have been [topic]" instead
  - **In connection notes ONLY:** "hear how [Company]'s approaching it" / "hear [Company]'s perspective" / any question / any meeting language ("chat", "discuss", "explore", "call", "catch up")
  - "Happy to share how" / "Happy to share what" — vendor language disguised as generosity
  - Stacking 3+ acronyms/regulators/entities in one sentence — dead giveaway of AI-generated text
  - "tends to look different at scale/at that scale" — consulting-speak, not DM-speak
  - "Would [Day] work for a quick 20 mins?" — bot-sounding CTA. Use "perhaps we can speak [Day]?" or "free [Day] for a chat?" instead
  - "Happy to spend 20 mins exploring" / "Happy to spend 20 mins to explore if it makes sense" — over-engineered CTA
  - "work best for you?" / "which works?" — formal scheduling language. Just end with "?"
- **CTA TONE RULE (Keith's correction 2026-03-23):** Meeting asks must sound like a person texting, not a calendar bot. Use lowercase openers ("perhaps", "free", "worth"), keep it one casual line. NEVER "Would X work for a quick 20 mins?" Read the CTA out loud — if it sounds like a meeting scheduler app, rewrite it.
- Sign off: "Keith, Freshworks." on all outbound. Just "Keith" on meeting confirmations.

---

## ⛔ MANDATORY PRE-SEND CHECKLIST — RUN BEFORE EVERY MESSAGE

**Before sending ANY message (connection note, first message, follow-up, InMail), run every draft through this checklist. If ANY check fails, rewrite the message. Do NOT send.**

### FORMATTING CHECKS
- [ ] **Paragraphing**: Clear paragraph breaks with blank lines. Hook = para 1. CTA = para 2. Sign-off = para 3. NEVER a wall of text.
- [ ] **Greeting on own line**: "Hi [Name]," MUST be its own paragraph. Never merge into body text. Blank line after greeting before body starts.
- [ ] **Capitalisation**: Every paragraph starts with a capital letter. Check each paragraph after the first — "ComfortDelGro..." not "comfortDelGro...", "There are..." not "there are...", "Happy to..." not "happy to...". Only the opening line after the prospect's name may use lowercase.
- [ ] **Length**: Connection note ≤ 300 chars. Day 3 ≤ 3 sentences. Day 7 ≤ 2 sentences. Day 14 ≤ 2 sentences. InMail ≤ 3 sentences. Objection reply ≤ 4 sentences. **If it reads like an email, it's too long.**
- [ ] **Sign-off**: Ends with "Keith, Freshworks." on its own line.

### ASEAN CULTURAL CHECKS (non-negotiable)
- [ ] **No pain/challenge language**: Scan for: "challenge", "difficult", "hard", "struggle", "pain", "problem", "no small feat", "complex". If ANY present → rewrite.
- [ ] **No opening with problems**: First sentence must be social proof, peer signal, or positive observation.
- [ ] **Honorifics**: Indonesian male = "Pak [First Name]". Indonesian female = "Bu [First Name]". Singaporean = first name only.

### WHY YOU, WHY NOW CHECKS
- [ ] **WHY YOU present**: References something specific to THIS person — their role, company, or unique signal.
- [ ] **WHY NOW present**: Includes a current trigger — industry trend, company initiative, new role.

### CIALDINI INFLUENCE CHECKS (1-2 per message)
- [ ] **At least 1 principle applied**: Social Proof / Scarcity / Reciprocity / Authority / Commitment / Liking. If none → rewrite.

### CTA CHECKS
- [ ] **Connection notes (Template A):** ONE sentence only. NO time slots. NO product names. NO role references. NO meeting language ("chat", "discuss", "explore", "call", "20 mins"). NO question marks. End with "keen to connect" + sign-off. ❌ NEVER "Worth connecting." / "on our radar" / "a few [industry] IT leaders" / "hear how [Company]'s approaching it". If ANY banned phrase present → rewrite.
- [ ] **Day 3+ messages (Template B onwards):** CTA names exactly 2 days + time window. If vague → rewrite. CTA must sound casual — "perhaps we can speak [Day]?" or "free [Day] for a chat?" NEVER "Would [Day] work for a quick 20 mins?" If the CTA sounds like a meeting scheduler app → rewrite.
- [ ] **Timezone in CTA:** Indonesian prospect → "JKT" (UTC+7). Singaporean prospect → "SGT" (UTC+8). NEVER use SGT for an Indonesian prospect. Verify the time conversion is correct (JKT = SGT minus 1hr).
- [ ] **Product routing:** Check `_shared/product-rules.md` — regulated industries get Device42 only, non-regulated get full ITSM. No product names in connection notes at all.

### FILLER & FORMALITY CHECKS
- [ ] **No filler opening**: First 5 words must NOT be: "Good to connect", "Thanks for connecting", "Thanks for accepting", "Great to be connected", "Appreciate the connection", "I wanted to reach out", "I came across", "I noticed that your".
- [ ] **No re-introduction**: Do not re-state name or company in body if already in sign-off.
- [ ] **No corporate tone**: Scan for: "I'd like to explore", "I believe there's an opportunity", "would be great to discuss", "keen to understand", "assess your current", "evaluate how". If ANY present → rewrite more casually.
- [ ] **No AI-generated patterns**: Scan for these telltale signs and rewrite if ANY are present:
  - Stacking multiple acronyms/regulators/frameworks in one sentence (e.g. "MAS, OJK, and BNM each want their own visibility")
  - Compound sentences that pack 2–3 ideas separated by em-dashes or commas where a human would just pick one
  - "Happy to share how [group] have been approaching this" — too polished, too vendor
  - Overly specific framing that sounds researched rather than conversational (e.g. "infra asset governance tends to look different at that scale")
  - Any sentence that reads like a consulting slide title disguised as casual chat
  - The "context + insight + offer" triple-structure in a single message — real people don't do this
  - **Test: read it out loud. If it sounds like a webinar intro or a cold email, it's AI-generated. Rewrite until it sounds like something you'd actually type in a LinkedIn DM with your thumbs.**
- [ ] **Reads like a DM, not an email**: Read it back. If it sounds like it belongs in an inbox with a subject line, it's too formal. Rewrite.

### OBJECTION REPLY CHECKS (only for Template G replies)
- [ ] **Acknowledged, not argued**: First paragraph thanks/validates — does NOT counter or dismiss their point.
- [ ] **Social proof present**: Second paragraph references what industry peers are doing — not a product pitch.
- [ ] **No defensive language**: Scan for "but", "however", "actually", "to be fair", "with all due respect". If opening a sentence → rewrite.
- [ ] **Soft CTA**: Meeting ask is casual and low-commitment. Two specific dates. Must use "perhaps we can speak" / "free [Day] for a chat?" / "worth comparing notes?" — NEVER "Would [Day] work for a quick 20 mins?" or "Happy to spend 20 mins exploring."
- [ ] **Checked LEARNINGS.md**: If prior objection replies are logged, preferred the approach that converted best for this objection type.

### POSITIVE REPLY CHECKS (only for Template H replies)
- [ ] **No over-talking**: Message is ≤ 3 sentences. Confirm enthusiasm + lock logistics. Do NOT re-pitch or add product detail.
- [ ] **Ask for email**: If no email provided yet, ask for it to send calendar invite.
- [ ] **Two slots offered**: If prospect hasn't specified a time, offer 2 specific slots.
- [ ] **Sign off "Keith"**: Positive reply sign-off is just "Keith" (not "Keith, Freshworks.")
- [ ] **Timing reply = positive**: If the prospect's reply is about scheduling/dates/availability, this is a POSITIVE reply, not an objection. Use Template H timing flow. Act immediately — no Keith approval needed. Check Keith's calendar before suggesting slots.
- [ ] **Calendar verified**: If responding to a timing reply, confirmed the suggested slot is actually free on Keith's Google Calendar.

### RE-APPROACH CHECKS (only if `re_approach = true`)
- [ ] **No old conversation reference**: Scan for "circling back", "following up from", "I messaged before", "reached out previously". If ANY present → rewrite.
- [ ] **Different hook**: Confirm the WHY NOW trigger differs from the original outreach (check LEARNINGS.md or tracker Notes).
- [ ] **Different Cialdini principle**: If original used Social Proof, use Authority/Reciprocity this time (or vice versa).

**If all checks pass → present the final draft to Keith for confirmation. If any fail → rewrite before presenting.**

---

## 🔒 HARD RULE: ALWAYS CONFIRM BEFORE SENDING

**NEVER auto-send a message on LinkedIn.** Every message — whether new, edited, or timing reply — MUST follow this flow:

1. Draft the message
2. Run through the pre-send checklist above
3. **Present the final message to Keith** (via Telegram or Cowork chat) and explicitly ask: "Ready to send this?"
4. **Wait for Keith's explicit confirmation** ("yes" / "send it" / "go" / "looks good")
5. ONLY THEN click Send on LinkedIn

This applies to ALL message types: connection notes, follow-ups, objection replies, timing replies, holiday greetings — no exceptions.

**If Keith suggests an edit:** apply the edit, show him the revised version, and wait for confirmation again. Do NOT send after applying an edit without re-confirming.

**The only exception** is if Keith explicitly says "send it directly" or "no need to confirm" for a specific message — and even then, only for that one message, not as a blanket override.
