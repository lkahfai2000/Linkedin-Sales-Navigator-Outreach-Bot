import { useState } from "react";

const FW = {
  green: "#12AF6A",
  darkGreen: "#0D8F50",
  navy: "#1A2332",
  darkBg: "#0F1923",
  lightBg: "#F5F7FA",
  white: "#FFFFFF",
  gray100: "#F0F2F5",
  gray200: "#E2E8F0",
  gray400: "#94A3B8",
  gray600: "#64748B",
  gray800: "#1E293B",
  accent: "#0EA5E9",
  warm: "#F59E0B",
  coral: "#EF4444",
  purple: "#8B5CF6",
};

const nodeData = {
  // Sources
  salesNav: { label: "Sales Navigator", sub: "Search & filter leads", detail: "Use Sales Nav advanced filters: title, company, geography, seniority. Save searches for weekly runs. Both daily and on-demand tasks source prospects here." },
  keithInput: { label: "Keith's Input", sub: "On-demand targets", detail: "Keith provides specific accounts or prospects via Telegram. Includes context like recent meetings, signals, or account-level intel that shapes the connection note." },

  // Scoring
  scoring: { label: "Score 1-10", sub: "Qualify before outreach", detail: "Every prospect scored on: title match, company fit, industry relevance, signals (new role, posts, hiring), mutual connections, and account-level intent. Focus on 7+ first." },

  // Tracker
  tracker: { label: "Excel Tracker", sub: "Master state of truth", detail: "freshworks_prospecting_hub.xlsx — tracks Name, Title, Company, Stage, Country, Industry, Score, LinkedIn URL, Last Touched, Next Action Date, all message drafts, and notes." },

  // Connection
  connReq: { label: "Connection Request", sub: "Template A — ≤300 chars", detail: "ONE sentence + sign-off. Lead with social proof. No pitch, no product names, no meeting language. Goal: get them to accept. That's it." },

  // Acceptance check
  acceptCheck: { label: "Accepted?", sub: "Per-profile check daily", detail: "Visit each prospect's LinkedIn profile. Check degree badge: 1st = accepted, 2nd/3rd = still pending. Do NOT rely on the sent invitations page (pagination issues)." },

  // Non-acceptor path
  nudgeInmail: { label: "Nudge InMail", sub: "Template E — Day 6+", detail: "Under 200 chars, no pitch, no product names. Fresh first touch via Sales Nav InMail. Uses 1 InMail credit. If still no acceptance after 7 more days → Cycle Complete." },

  // Accepted path
  day3: { label: "Day 3 Follow-up", sub: "Template B — first touch", detail: "2-3 sentences max. WHY YOU/WHY NOW + social proof + CTA with two specific dates. Casual tone. 'perhaps we can speak [Day], [time]?' Product names OK from Day 3." },
  day7: { label: "Day 7 Nudge", sub: "Template C — fresh angle", detail: "NOT a rehash of Day 3. Find something new: fresh company signal, industry stat, different angle. 2 sentences max. BANNED: 'just following up', 'circling back'." },
  day14: { label: "Day 14 Break-up", sub: "Template D — graceful exit", detail: "Last touch. Zero pressure. No recap, no re-pitch. Offer slots + ask for email. 'no worries if the timing's off — happy to revisit whenever it makes sense.'" },

  // Reply handling
  replied: { label: "Prospect Replied", sub: "Engagement detected", detail: "Any reply — positive, objection, or redirect — is a win. Classify the reply type, then use Template G (objection) or H (positive reply). Act fast." },

  // Outcomes
  meetingBooked: { label: "Meeting Booked", sub: "Calendar invite sent", detail: "Appointment confirmed. Send calendar invite with Zoom link. Note both SGT and prospect's local timezone. Update tracker to 'Appointment Set'." },
  cycleComplete: { label: "Cycle Complete", sub: "Sequence exhausted", detail: "Full sequence completed with no reply, or prospect dropped by Keith. Can be re-approached after 3+ months with Template F (fresh angle, different hook)." },

  // Automation
  dailyTask: { label: "Daily Task", sub: "Mon-Fri 9am SGT", detail: "Automated agent: checks replies, checks acceptances (oldest first), runs due follow-ups, scores new prospects (Mon), drafts messages, sends Telegram digest for approval, then executes." },
  onDemand: { label: "On-Demand Task", sub: "Keith triggers", detail: "Keith provides account context via Telegram. Agent researches prospects, scores them, drafts connection notes, sends digest for approval, then executes on LinkedIn." },

  // Telegram
  telegram: { label: "Telegram", sub: "Approval & alerts", detail: "All messages require Keith's approval via Telegram before sending. Real-time alerts for: connection accepted, prospect replied, meeting booked, stale prospects (2+ days overdue)." },
};

const edges = [
  { from: "salesNav", to: "scoring", label: "" },
  { from: "keithInput", to: "scoring", label: "" },
  { from: "scoring", to: "tracker", label: "7+ score" },
  { from: "tracker", to: "connReq", label: "" },
  { from: "connReq", to: "acceptCheck", label: "wait 1-6 days" },
  { from: "acceptCheck", to: "nudgeInmail", label: "No", type: "no" },
  { from: "acceptCheck", to: "day3", label: "Yes", type: "yes" },
  { from: "nudgeInmail", to: "cycleComplete", label: "7 days, still no" },
  { from: "day3", to: "day7", label: "no reply, 4 days" },
  { from: "day7", to: "day14", label: "no reply, 7 days" },
  { from: "day14", to: "cycleComplete", label: "no reply, 7 days" },
  { from: "day3", to: "replied", label: "reply", type: "reply" },
  { from: "day7", to: "replied", label: "reply", type: "reply" },
  { from: "day14", to: "replied", label: "reply", type: "reply" },
  { from: "replied", to: "meetingBooked", label: "" },
  { from: "dailyTask", to: "tracker", label: "reads & updates" },
  { from: "onDemand", to: "tracker", label: "reads & updates" },
  { from: "telegram", to: "dailyTask", label: "approvals" },
  { from: "telegram", to: "onDemand", label: "approvals" },
];

// Layout positions
const positions = {
  // Row 0 — Sources
  salesNav: { x: 80, y: 30, w: 150, h: 56 },
  keithInput: { x: 280, y: 30, w: 150, h: 56 },
  // Row 1 — Scoring + Tracker
  scoring: { x: 180, y: 120, w: 150, h: 56 },
  tracker: { x: 180, y: 210, w: 150, h: 56 },
  // Row 2 — Connection
  connReq: { x: 180, y: 305, w: 150, h: 56 },
  // Row 3 — Decision
  acceptCheck: { x: 195, y: 400, w: 120, h: 56 },
  // Left branch — Non-acceptor
  nudgeInmail: { x: 20, y: 490, w: 150, h: 56 },
  // Right branch — Accepted sequence
  day3: { x: 380, y: 400, w: 150, h: 56 },
  day7: { x: 380, y: 490, w: 150, h: 56 },
  day14: { x: 380, y: 580, w: 150, h: 56 },
  // Reply
  replied: { x: 600, y: 490, w: 150, h: 56 },
  // Outcomes
  meetingBooked: { x: 600, y: 580, w: 150, h: 56 },
  cycleComplete: { x: 20, y: 580, w: 150, h: 56 },
  // Automation
  dailyTask: { x: 600, y: 120, w: 150, h: 56 },
  onDemand: { x: 600, y: 210, w: 150, h: 56 },
  telegram: { x: 600, y: 30, w: 150, h: 56 },
};

const getColor = (id) => {
  const colors = {
    salesNav: { fill: "#E0F2FE", stroke: FW.accent },
    keithInput: { fill: "#FEF3C7", stroke: FW.warm },
    scoring: { fill: "#EDE9FE", stroke: FW.purple },
    tracker: { fill: FW.gray100, stroke: FW.gray600 },
    connReq: { fill: "#D1FAE5", stroke: FW.green },
    acceptCheck: { fill: "#FEF3C7", stroke: FW.warm },
    nudgeInmail: { fill: "#FFE4E6", stroke: FW.coral },
    day3: { fill: "#D1FAE5", stroke: FW.green },
    day7: { fill: "#D1FAE5", stroke: FW.darkGreen },
    day14: { fill: "#E0F2FE", stroke: FW.accent },
    replied: { fill: "#FEF3C7", stroke: FW.warm },
    meetingBooked: { fill: "#D1FAE5", stroke: FW.green },
    cycleComplete: { fill: FW.gray100, stroke: FW.gray600 },
    dailyTask: { fill: "#1E293B", stroke: FW.green, text: FW.white, sub: FW.gray400 },
    onDemand: { fill: "#1E293B", stroke: FW.warm, text: FW.white, sub: FW.gray400 },
    telegram: { fill: "#1E293B", stroke: FW.accent, text: FW.white, sub: FW.gray400 },
  };
  return colors[id] || { fill: FW.gray100, stroke: FW.gray600 };
};

const edgePath = (from, to) => {
  const f = positions[from];
  const t = positions[to];
  if (!f || !t) return "";
  const fx = f.x + f.w / 2, fy = f.y + f.h;
  const tx = t.x + t.w / 2, ty = t.y;

  // Special cases for horizontal connections
  if (from === "acceptCheck" && to === "nudgeInmail") {
    return `M ${f.x} ${f.y + f.h / 2} L ${t.x + t.w} ${t.y + t.h / 2}`;
  }
  if (from === "acceptCheck" && to === "day3") {
    return `M ${f.x + f.w} ${f.y + f.h / 2} L ${t.x} ${t.y + t.h / 2}`;
  }
  if ((from === "day3" || from === "day7" || from === "day14") && to === "replied") {
    return `M ${f.x + f.w} ${f.y + f.h / 2} L ${t.x} ${t.y + t.h / 2}`;
  }
  if (from === "nudgeInmail" && to === "cycleComplete") {
    return `M ${fx} ${fy} L ${tx} ${ty}`;
  }
  if (from === "replied" && to === "meetingBooked") {
    return `M ${fx} ${fy} L ${tx} ${ty}`;
  }
  // Automation links
  if ((from === "dailyTask" || from === "onDemand") && to === "tracker") {
    return `M ${f.x} ${f.y + f.h / 2} L ${t.x + t.w} ${t.y + t.h / 2}`;
  }
  if (from === "telegram" && (to === "dailyTask" || to === "onDemand")) {
    return `M ${fx} ${fy} L ${tx} ${ty}`;
  }

  // Default: vertical with optional L-bend
  if (Math.abs(fx - tx) < 5) {
    return `M ${fx} ${fy} L ${tx} ${ty}`;
  }
  const midY = fy + (ty - fy) / 2;
  return `M ${fx} ${fy} L ${fx} ${midY} L ${tx} ${midY} L ${tx} ${ty}`;
};

const edgeLabelPos = (from, to) => {
  const f = positions[from];
  const t = positions[to];
  if (!f || !t) return { x: 0, y: 0 };

  if (from === "acceptCheck" && to === "nudgeInmail") {
    return { x: (f.x + t.x + t.w) / 2, y: f.y + f.h / 2 - 8 };
  }
  if (from === "acceptCheck" && to === "day3") {
    return { x: (f.x + f.w + t.x) / 2, y: f.y + f.h / 2 - 8 };
  }
  if ((from === "day3" || from === "day7" || from === "day14") && to === "replied") {
    return { x: (f.x + f.w + t.x) / 2, y: f.y + f.h / 2 - 8 };
  }

  const fx = f.x + f.w / 2, fy = f.y + f.h;
  const tx = t.x + t.w / 2, ty = t.y;
  return { x: (fx + tx) / 2 + 4, y: (fy + ty) / 2 - 4 };
};

export default function SystemOverview() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  const node = selected ? nodeData[selected] : null;

  return (
    <div className="min-h-screen" style={{ background: FW.lightBg, fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1 h-8 rounded" style={{ background: FW.green }} />
            <h1 className="text-2xl font-bold" style={{ color: FW.navy }}>Outreach System Overview</h1>
          </div>
          <p className="text-sm ml-4" style={{ color: FW.gray600 }}>Click any node to see details. This is the full end-to-end flow powering Keith's LinkedIn outreach.</p>
        </div>

        {/* SVG Diagram */}
        <div className="rounded-xl border overflow-hidden" style={{ background: FW.white, borderColor: FW.gray200 }}>
          <svg viewBox="0 0 800 660" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block">
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={FW.gray400} />
              </marker>
              <marker id="arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={FW.green} />
              </marker>
              <marker id="arrow-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={FW.coral} />
              </marker>
              <marker id="arrow-warm" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill={FW.warm} />
              </marker>
              <filter id="shadow">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.08" />
              </filter>
              <filter id="glow">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodOpacity="0.3" floodColor={FW.green} />
              </filter>
            </defs>

            {/* Background sections */}
            <rect x="0" y="0" width="560" height="100" rx="0" fill="#F8FAFC" opacity="0.5" />
            <text x="10" y="18" fontSize="10" fill={FW.gray400} fontWeight="600">PROSPECT SOURCES</text>

            <rect x="560" y="0" width="240" height="290" rx="0" fill="#F1F5F9" opacity="0.5" />
            <text x="570" y="18" fontSize="10" fill={FW.gray400} fontWeight="600">AUTOMATION ENGINE</text>

            <rect x="0" y="290" width="560" height="380" rx="0" fill="#F0FDF9" opacity="0.3" />
            <text x="10" y="302" fontSize="10" fill={FW.gray400} fontWeight="600">OUTREACH SEQUENCE</text>

            {/* Edges */}
            {edges.map((e, i) => {
              const d = edgePath(e.from, e.to);
              if (!d) return null;
              const lp = edgeLabelPos(e.from, e.to);
              let strokeColor = FW.gray400;
              let marker = "url(#arrow)";
              if (e.type === "yes") { strokeColor = FW.green; marker = "url(#arrow-green)"; }
              if (e.type === "no") { strokeColor = FW.coral; marker = "url(#arrow-red)"; }
              if (e.type === "reply") { strokeColor = FW.warm; marker = "url(#arrow-warm)"; }

              return (
                <g key={i}>
                  <path d={d} fill="none" stroke={strokeColor} strokeWidth="1.5" markerEnd={marker} strokeDasharray={e.type === "reply" ? "4,3" : "none"} />
                  {e.label && (
                    <text x={lp.x} y={lp.y} fontSize="9" fill={strokeColor} fontWeight="500" textAnchor="middle">
                      {e.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {Object.entries(positions).map(([id, pos]) => {
              const c = getColor(id);
              const isHovered = hovered === id;
              const isSelected = selected === id;
              const nd = nodeData[id];

              return (
                <g
                  key={id}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setSelected(selected === id ? null : id)}
                >
                  <rect
                    x={pos.x} y={pos.y} width={pos.w} height={pos.h} rx="10"
                    fill={c.fill} stroke={isSelected ? FW.green : c.stroke} strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 1.5}
                    filter={isHovered || isSelected ? "url(#shadow)" : "none"}
                  />
                  {/* Diamond overlay for decision node */}
                  {id === "acceptCheck" && (
                    <polygon
                      points={`${pos.x + pos.w / 2},${pos.y + 4} ${pos.x + pos.w - 6},${pos.y + pos.h / 2} ${pos.x + pos.w / 2},${pos.y + pos.h - 4} ${pos.x + 6},${pos.y + pos.h / 2}`}
                      fill="none" stroke={c.stroke} strokeWidth="1" strokeDasharray="3,2" opacity="0.4"
                    />
                  )}
                  <text
                    x={pos.x + pos.w / 2} y={pos.y + (nd?.sub ? 22 : pos.h / 2 + 4)}
                    textAnchor="middle" fontSize="12" fontWeight="700"
                    fill={c.text || FW.gray800}
                  >
                    {nd?.label}
                  </text>
                  {nd?.sub && (
                    <text
                      x={pos.x + pos.w / 2} y={pos.y + 38}
                      textAnchor="middle" fontSize="9" fontWeight="400"
                      fill={c.sub || FW.gray600}
                    >
                      {nd.sub}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Detail Panel */}
        {node && (
          <div
            className="mt-4 rounded-xl border p-5 transition-all"
            style={{ background: FW.white, borderColor: FW.green, borderWidth: 2 }}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold" style={{ color: FW.navy }}>{node.label}</h3>
                <p className="text-xs mt-0.5" style={{ color: FW.gray400 }}>{node.sub}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-xl leading-none px-2 py-1 rounded hover:bg-gray-100"
                style={{ color: FW.gray400 }}
              >
                ×
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: FW.gray600 }}>
              {node.detail}
            </p>
          </div>
        )}

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs" style={{ color: FW.gray600 }}>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded" style={{ background: "#D1FAE5", border: `1.5px solid ${FW.green}` }} />
            <span>Outreach step</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded" style={{ background: "#FEF3C7", border: `1.5px solid ${FW.warm}` }} />
            <span>Decision / Reply</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded" style={{ background: "#1E293B", border: `1.5px solid ${FW.green}` }} />
            <span>Automation</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="20" height="8"><line x1="0" y1="4" x2="20" y2="4" stroke={FW.warm} strokeWidth="1.5" strokeDasharray="4,3" /></svg>
            <span>Reply path</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="20" height="8"><line x1="0" y1="4" x2="20" y2="4" stroke={FW.green} strokeWidth="1.5" /></svg>
            <span>Accepted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="20" height="8"><line x1="0" y1="4" x2="20" y2="4" stroke={FW.coral} strokeWidth="1.5" /></svg>
            <span>Not accepted</span>
          </div>
        </div>
      </div>
    </div>
  );
}
