import { useState } from "react";

const COLORS = {
  green: "#12AF6A",
  greenDark: "#0E8C55",
  navy: "#1A2332",
  dark: "#0F1923",
  light: "#F5F7FA",
  amber: "#F59E0B",
  red: "#EF4444",
  blue: "#3B82F6",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray400: "#9CA3AF",
  gray600: "#4B5563",
  gray800: "#1F2937",
  white: "#FFFFFF",
};

// === DATA ===
const funnelData = [
  { stage: "Connection Sent", count: 29, color: COLORS.blue },
  { stage: "Accepted", count: 8, color: COLORS.green, pct: "27.6%" },
  { stage: "Day 3 Sent", count: 8, color: "#6366F1" },
  { stage: "Day 7 Sent", count: 4, color: "#8B5CF6" },
  { stage: "Day 14 Sent", count: 2, color: "#A78BFA" },
  { stage: "Replied", count: 3, color: COLORS.amber, pct: "10.3%" },
  { stage: "Meeting Booked", count: 2, color: "#10B981", pct: "6.9%" },
];

const stageBreakdown = [
  { stage: "No Response", count: 18, color: COLORS.gray400 },
  { stage: "Day 7 Sent", count: 4, color: "#8B5CF6" },
  { stage: "Cycle Complete", count: 2, color: COLORS.gray600 },
  { stage: "Meeting Booked", count: 2, color: "#10B981" },
  { stage: "Dropped", count: 2, color: COLORS.red },
  { stage: "Nudge Sent", count: 1, color: COLORS.amber },
];

const weeklyVolume = [
  { week: "W11 (Mar 9)", sent: 5, source: "Weekly", label: "Pilot run" },
  { week: "W11 (Mar 11-12)", sent: 7, source: "On-Demand", label: "M1, Keppel" },
  { week: "W12 (Mar 13)", sent: 6, source: "On-Demand", label: "UOB, Sinarmas, MIND ID" },
  { week: "W12 (Mar 16)", sent: 5, source: "Weekly", label: "ID banking batch" },
  { week: "W13 (Mar 17-19)", sent: 0, source: "Follow-ups", label: "Acceptances + Day 3s" },
  { week: "W13 (Mar 23)", sent: 2, source: "Weekly", label: "Kimia Farma, Maxeon" },
  { week: "W14 (Mar 31)", sent: 0, source: "Follow-ups", label: "Day 7s + nudges" },
];

const countryData = [
  { country: "Singapore", count: 17, pct: "59%", flag: "🇸🇬" },
  { country: "Indonesia", count: 12, pct: "41%", flag: "🇮🇩" },
];

const industryData = [
  { industry: "FSI / Banking", count: 12, pct: "41%" },
  { industry: "Telecommunications", count: 5, pct: "17%" },
  { industry: "Conglomerate", count: 4, pct: "14%" },
  { industry: "Mining", count: 2, pct: "7%" },
  { industry: "Manufacturing", count: 2, pct: "7%" },
  { industry: "Other", count: 4, pct: "14%" },
];

const scoreData = {
  avg: 8.0,
  min: 4,
  max: 12,
  buckets: [
    { range: "11+", count: 3, color: "#10B981" },
    { range: "8-10", count: 16, color: COLORS.green },
    { range: "6-7", count: 5, color: COLORS.amber },
    { range: "4-5", count: 5, color: COLORS.red },
  ],
};

const keyWins = [
  {
    name: "Yosua Pangihutan Sagala",
    company: "PT Bank Raya Indonesia",
    outcome: "Meeting Booked",
    detail: "Same-day acceptance. Day 3 → timing reply (Lebaran) → meeting booked 26 Mar.",
    score: "11/10",
    daysToMeeting: 10,
  },
  {
    name: "Arifiandy Permata Veithzal",
    company: "PT Bank Rakyat Indonesia (BRI)",
    outcome: "Meeting Booked",
    detail: "Accepted Day 2. Timing reply (Lebaran holiday). Scheduling → meeting 27 Mar 3:30pm JKT.",
    score: "10/10",
    daysToMeeting: 11,
  },
  {
    name: "Manoj Kumar Gona",
    company: "Maxeon Solar Technologies",
    outcome: "Day 7 Sent (Active)",
    detail: "Accepted Day 1 (fastest). Day 3 sent, Day 7 sent. Seen but no reply yet.",
    score: "8/10",
    daysToMeeting: null,
  },
];

const learnings = [
  {
    category: "Messaging",
    icon: "✉️",
    items: [
      "Connection notes with time-slot CTAs violate Template A rules — 4 notes sent on Mar 16 had this error. Pre-send checklist now enforced strictly.",
      "\"A few [industry] leaders\" phrasing banned — use direct category instead: \"banks in SG\", \"telco teams in Indonesia\".",
      "\"On our radar\" and \"natural fit\" banned — too sales-pitchy for connection notes.",
      "Social proof opener pattern confirmed: \"[Category] in [region] have been [topic]\" → bridge to company → \"keen to connect\".",
    ],
  },
  {
    category: "Cultural",
    icon: "🌏",
    items: [
      "Chinese name convention: use FULL given name (two words). \"Teck Guan Yeo\" → address as \"Teck Guan\", never \"Teck\".",
      "Lebaran (Idul Fitri) timing critical — 2 meetings booked by sending holiday greetings + post-holiday date slots.",
      "Indonesian honorifics (Pak/Bu) non-negotiable. Singapore = first name only.",
      "Holiday greeting IS the message on Day 7+. Don't re-pitch — just greet + suggest post-holiday time.",
    ],
  },
  {
    category: "Technical",
    icon: "⚙️",
    items: [
      "Per-profile acceptance check is authoritative — sent invitations page misses prospects when 10+ pending.",
      "Sales Nav messaging uses separate inbox from regular LinkedIn — use regular LinkedIn for thread continuity.",
      "JavaScript textarea injection needed for multi-line connection notes (Enter key dismisses modal).",
      "Clipboard paste (Cmd+V) required for Sales Nav messaging textarea — type() causes React state issues.",
    ],
  },
  {
    category: "Operational",
    icon: "📋",
    items: [
      "Checkpoint system (run-state-today.md) enables clean resume after context compaction — critical for long Monday runs.",
      "Reply ownership rule: agent NEVER classifies replies. Keith decides. Prevents premature sequence closures.",
      "Calendar invite flow fully authorized for autonomous execution — no separate Telegram approval needed.",
      "Break-up text (Day 14) updated: soft opt-out + peer reference + 15-min low-commitment CTA.",
    ],
  },
];

const kpiCards = [
  { label: "Total Prospects", value: "29", sub: "12 Weekly · 17 On-Demand", icon: "👥" },
  { label: "Acceptance Rate", value: "27.6%", sub: "8 of 29 accepted", icon: "🤝" },
  { label: "Reply Rate", value: "10.3%", sub: "3 replied (of 29 sent)", icon: "💬" },
  { label: "Meetings Booked", value: "2", sub: "6.9% conversion", icon: "📅" },
  { label: "Avg ICP Score", value: "8.0", sub: "Range: 4–12", icon: "⭐" },
  { label: "Active Sequences", value: "5", sub: "4 Day 7 + 1 Nudge", icon: "🔄" },
];

// === COMPONENTS ===

function Card({ children, className = "", style = {} }) {
  return (
    <div
      style={{
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)",
        border: `1px solid ${COLORS.gray200}`,
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: COLORS.navy, margin: 0 }}>{children}</h2>
      {sub && <p style={{ fontSize: 13, color: COLORS.gray600, margin: "4px 0 0" }}>{sub}</p>}
    </div>
  );
}

function KPIGrid() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
      {kpiCards.map((k) => (
        <Card key={k.label} style={{ textAlign: "center", padding: 16 }}>
          <div style={{ fontSize: 24, marginBottom: 4 }}>{k.icon}</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy }}>{k.value}</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.gray800, marginTop: 2 }}>{k.label}</div>
          <div style={{ fontSize: 11, color: COLORS.gray600, marginTop: 2 }}>{k.sub}</div>
        </Card>
      ))}
    </div>
  );
}

function FunnelChart() {
  const maxCount = Math.max(...funnelData.map((d) => d.count));
  return (
    <Card>
      <SectionTitle sub="From connection request to meeting booked">Conversion Funnel</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {funnelData.map((d) => (
          <div key={d.stage} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 120, fontSize: 12, fontWeight: 600, color: COLORS.gray800, textAlign: "right" }}>
              {d.stage}
            </div>
            <div style={{ flex: 1, backgroundColor: COLORS.gray100, borderRadius: 6, height: 28, position: "relative" }}>
              <div
                style={{
                  width: `${(d.count / maxCount) * 100}%`,
                  backgroundColor: d.color,
                  height: "100%",
                  borderRadius: 6,
                  minWidth: d.count > 0 ? 32 : 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "width 0.5s ease",
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.white }}>{d.count}</span>
              </div>
            </div>
            {d.pct && (
              <div style={{ width: 50, fontSize: 11, fontWeight: 600, color: d.color }}>{d.pct}</div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

function StageDonut() {
  const total = stageBreakdown.reduce((s, d) => s + d.count, 0);
  let cumulative = 0;
  const segments = stageBreakdown.map((d) => {
    const start = cumulative;
    cumulative += d.count;
    return { ...d, startPct: (start / total) * 100, pct: (d.count / total) * 100 };
  });

  return (
    <Card>
      <SectionTitle sub="Where all 29 prospects stand today">Current Pipeline Status</SectionTitle>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg width={140} height={140} viewBox="0 0 140 140">
          {segments.map((seg, i) => {
            const r = 55;
            const circumference = 2 * Math.PI * r;
            const dashLen = (seg.pct / 100) * circumference;
            const dashOffset = -((seg.startPct / 100) * circumference);
            return (
              <circle
                key={i}
                cx={70}
                cy={70}
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth={20}
                strokeDasharray={`${dashLen} ${circumference - dashLen}`}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 70 70)"
              />
            );
          })}
          <text x={70} y={65} textAnchor="middle" fontSize={22} fontWeight={800} fill={COLORS.navy}>
            {total}
          </text>
          <text x={70} y={82} textAnchor="middle" fontSize={11} fill={COLORS.gray600}>
            total
          </text>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {stageBreakdown.map((d) => (
            <div key={d.stage} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: d.color }} />
              <span style={{ fontSize: 13, color: COLORS.gray800 }}>
                {d.stage} <strong>({d.count})</strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function GeoIndustry() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <Card>
        <SectionTitle>Geography</SectionTitle>
        {countryData.map((c) => (
          <div key={c.country} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${COLORS.gray100}` }}>
            <span style={{ fontSize: 14 }}>
              {c.flag} {c.country}
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy }}>
              {c.count} ({c.pct})
            </span>
          </div>
        ))}
      </Card>
      <Card>
        <SectionTitle>Industry Mix</SectionTitle>
        {industryData.map((d) => (
          <div key={d.industry} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${COLORS.gray100}` }}>
            <span style={{ fontSize: 13, color: COLORS.gray800 }}>{d.industry}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>
              {d.count} ({d.pct})
            </span>
          </div>
        ))}
      </Card>
    </div>
  );
}

function ScoreDistribution() {
  const maxBucket = Math.max(...scoreData.buckets.map((b) => b.count));
  return (
    <Card>
      <SectionTitle sub={`Average: ${scoreData.avg}/10 · Range: ${scoreData.min}–${scoreData.max}`}>
        ICP Score Distribution
      </SectionTitle>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 120, justifyContent: "center" }}>
        {scoreData.buckets.map((b) => (
          <div key={b.range} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.navy }}>{b.count}</span>
            <div
              style={{
                width: 48,
                height: (b.count / maxBucket) * 80,
                backgroundColor: b.color,
                borderRadius: "6px 6px 0 0",
                transition: "height 0.5s ease",
              }}
            />
            <span style={{ fontSize: 11, color: COLORS.gray600, fontWeight: 600 }}>{b.range}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function KeyWins() {
  return (
    <Card>
      <SectionTitle sub="Best outcomes from March outreach">Key Wins</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {keyWins.map((w) => (
          <div
            key={w.name}
            style={{
              padding: 14,
              borderRadius: 8,
              backgroundColor: w.outcome === "Meeting Booked" ? "#ECFDF5" : "#FEF3C7",
              border: `1px solid ${w.outcome === "Meeting Booked" ? "#A7F3D0" : "#FDE68A"}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy }}>{w.name}</span>
                <span style={{ fontSize: 12, color: COLORS.gray600, marginLeft: 8 }}>{w.company}</span>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: 20,
                  backgroundColor: w.outcome === "Meeting Booked" ? COLORS.green : COLORS.amber,
                  color: COLORS.white,
                }}
              >
                {w.outcome}
              </span>
            </div>
            <p style={{ fontSize: 12, color: COLORS.gray800, margin: "6px 0 0", lineHeight: 1.5 }}>{w.detail}</p>
            <div style={{ display: "flex", gap: 16, marginTop: 6 }}>
              <span style={{ fontSize: 11, color: COLORS.gray600 }}>Score: {w.score}</span>
              {w.daysToMeeting && (
                <span style={{ fontSize: 11, color: COLORS.gray600 }}>Days to meeting: {w.daysToMeeting}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function WeeklyTimeline() {
  return (
    <Card>
      <SectionTitle sub="Outreach cadence across March">Weekly Activity</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {weeklyVolume.map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 130, fontSize: 11, fontWeight: 600, color: COLORS.gray600, textAlign: "right" }}>
              {w.week}
            </div>
            <div
              style={{
                width: w.sent > 0 ? Math.max(w.sent * 20, 40) : 20,
                height: 24,
                backgroundColor: w.source === "Weekly" ? COLORS.green : w.source === "On-Demand" ? COLORS.blue : COLORS.gray400,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "width 0.3s ease",
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.white }}>
                {w.sent > 0 ? w.sent : "—"}
              </span>
            </div>
            <span style={{ fontSize: 11, color: COLORS.gray600 }}>
              <span
                style={{
                  fontWeight: 600,
                  color: w.source === "Weekly" ? COLORS.green : w.source === "On-Demand" ? COLORS.blue : COLORS.gray400,
                }}
              >
                {w.source}
              </span>{" "}
              — {w.label}
            </span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
        <span style={{ fontSize: 11, display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: COLORS.green, display: "inline-block" }} /> Weekly
        </span>
        <span style={{ fontSize: 11, display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: COLORS.blue, display: "inline-block" }} /> On-Demand
        </span>
        <span style={{ fontSize: 11, display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: COLORS.gray400, display: "inline-block" }} /> Follow-ups
        </span>
      </div>
    </Card>
  );
}

function LearningsSection() {
  const [expanded, setExpanded] = useState(null);
  return (
    <Card>
      <SectionTitle sub="What the system learned in March — baked into the automation">
        Learnings Log
      </SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {learnings.map((cat) => (
          <div key={cat.category}>
            <div
              onClick={() => setExpanded(expanded === cat.category ? null : cat.category)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 12px",
                backgroundColor: expanded === cat.category ? COLORS.navy : COLORS.gray100,
                color: expanded === cat.category ? COLORS.white : COLORS.navy,
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 14,
                transition: "all 0.2s ease",
              }}
            >
              <span>{cat.icon}</span>
              <span>{cat.category}</span>
              <span style={{ marginLeft: "auto", fontSize: 12, opacity: 0.7 }}>
                {cat.items.length} learnings
              </span>
              <span style={{ fontSize: 16 }}>{expanded === cat.category ? "▾" : "▸"}</span>
            </div>
            {expanded === cat.category && (
              <div style={{ padding: "8px 12px 4px", display: "flex", flexDirection: "column", gap: 8 }}>
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      fontSize: 13,
                      color: COLORS.gray800,
                      lineHeight: 1.6,
                      padding: "8px 12px",
                      backgroundColor: COLORS.gray100,
                      borderRadius: 6,
                      borderLeft: `3px solid ${COLORS.green}`,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

function EfficiencyMetrics() {
  const metrics = [
    { label: "Avg days to acceptance", value: "1.3 days", detail: "Based on 8 acceptances (range: same-day to 2 days)", good: true },
    { label: "Avg days to meeting", value: "10.5 days", detail: "2 meetings from 29 prospects contacted", good: true },
    { label: "Nudge conversion", value: "0%", detail: "0 of 5 nudge InMails led to acceptance", good: false },
    { label: "Connection note violations", value: "4", detail: "W12 batch had time-slot CTAs in connection notes", good: false },
    { label: "Outreach days active", value: "12", detail: "Mar 9–31 (excl weekends + Lebaran)", good: true },
    { label: "Messages sent", value: "~45", detail: "29 connections + 8 Day 3 + 4 Day 7 + 2 Day 14 + nudges", good: true },
  ];

  return (
    <Card>
      <SectionTitle sub="How efficiently the system is operating">Efficiency Metrics</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {metrics.map((m) => (
          <div
            key={m.label}
            style={{
              padding: 12,
              borderRadius: 8,
              backgroundColor: COLORS.gray100,
              borderLeft: `3px solid ${m.good ? COLORS.green : COLORS.red}`,
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy }}>{m.value}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.gray800, marginTop: 2 }}>{m.label}</div>
            <div style={{ fontSize: 11, color: COLORS.gray600, marginTop: 2 }}>{m.detail}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// === MAIN ===
export default function MarchReportCard() {
  return (
    <div
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: 24,
        backgroundColor: COLORS.light,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.navy} 0%, ${COLORS.dark} 100%)`,
          borderRadius: 16,
          padding: "28px 24px",
          marginBottom: 20,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -20,
            right: -20,
            width: 120,
            height: 120,
            borderRadius: "50%",
            backgroundColor: COLORS.green,
            opacity: 0.1,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              backgroundColor: COLORS.green,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 800,
              color: COLORS.white,
            }}
          >
            f
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.green, letterSpacing: 1.5, textTransform: "uppercase" }}>
            Freshworks
          </span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: COLORS.white, margin: "4px 0" }}>
          March 2026 — Outreach Report Card
        </h1>
        <p style={{ fontSize: 14, color: COLORS.gray400, margin: 0 }}>
          LinkedIn Prospecting · Singapore & Indonesia · Enterprise New Business
        </p>
      </div>

      {/* KPIs */}
      <KPIGrid />

      <div style={{ height: 16 }} />

      {/* Funnel + Donut */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <FunnelChart />
        <StageDonut />
      </div>

      <div style={{ height: 16 }} />

      {/* Efficiency */}
      <EfficiencyMetrics />

      <div style={{ height: 16 }} />

      {/* Key Wins */}
      <KeyWins />

      <div style={{ height: 16 }} />

      {/* Timeline */}
      <WeeklyTimeline />

      <div style={{ height: 16 }} />

      {/* Geo + Industry */}
      <GeoIndustry />

      <div style={{ height: 16 }} />

      {/* Score */}
      <ScoreDistribution />

      <div style={{ height: 16 }} />

      {/* Learnings */}
      <LearningsSection />

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "20px 0 8px", fontSize: 11, color: COLORS.gray400 }}>
        Generated 1 Apr 2026 · Data from freshworks_prospecting_hub.xlsx + LEARNINGS.md
      </div>
    </div>
  );
}